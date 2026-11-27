const http = require('http');

const PORT = parseInt(process.env.PORT || '3005', 10);

function request(options, data) {
  return new Promise((resolve, reject) => {
    const opts = { ...options, port: PORT };
    const req = http.request(opts, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body,
        });
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- STARTING E2E VERIFICATION FOR MAULI WEB CO. ---');
  let failures = 0;

  async function test(name, fn) {
    try {
      process.stdout.write(`Testing: ${name}... `);
      await fn();
      console.log('PASSED [OK]');
    } catch (err) {
      console.log('FAILED [X]');
      console.error(err);
      failures++;
    }
  }

  // 1. Homepage
  await test('Public Homepage (/) renders brand and headline', async () => {
    const res = await request({ hostname: 'localhost', port: 3000, path: '/', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('MAULI') || !res.body.includes('Turn Your Vision Into')) {
      throw new Error('Homepage did not include expected brand or headline copy');
    }
  });

  // 2. Services Page
  await test('Services Page (/services) renders 3 core platforms', async () => {
    const res = await request({ hostname: 'localhost', port: 3000, path: '/services', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('Custom') || !res.body.includes('Wix') || !res.body.includes('Squarespace')) {
      throw new Error('Services page missing one of the 3 platforms');
    }
  });

  // 3. Portfolio Page
  await test('Portfolio Page (/portfolio) renders showcase', async () => {
    const res = await request({ hostname: 'localhost', port: 3000, path: '/portfolio', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  // 4. Contact Page
  await test('Contact Page (/contact) renders client acquisition form', async () => {
    const res = await request({ hostname: 'localhost', port: 3000, path: '/contact', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('Inquiry') && !res.body.includes('Platform')) {
      throw new Error('Contact page missing inquiry fields');
    }
  });

  // 5. Submit Client Acquisition Inquiry
  let createdInquiryId = '';
  await test('Client Inquiry Submission (POST /api/inquiries)', async () => {
    const inquiryPayload = {
      name: 'Julian Vance',
      email: 'julian@vancestudios.com',
      company: 'Vance Architecture Studio',
      websiteType: 'Portfolio / Creative Monograph',
      preferredPlatform: 'Squarespace',
      description: 'Looking to build an editorial monograph portfolio for our high-end residential architecture firm.',
      budgetRange: '$2,500 – $5,000 USD',
      deadline: 'Within 4 weeks',
      referenceUrl: 'https://vancestudios.example.com',
    };

    const res = await request(
      {
        hostname: 'localhost',
        port: 3000,
        path: '/api/inquiries',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      inquiryPayload
    );

    if (res.statusCode !== 201) throw new Error(`Expected 201, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    if (!data.success || !data.inquiryId) throw new Error('Inquiry not acknowledged');
    createdInquiryId = data.inquiryId;
  });

  // 6. Admin Authentication
  let adminCookie = '';
  await test('Admin Sign In (POST /api/auth/login)', async () => {
    const loginPayload = {
      email: 'admin@mauliweb.co',
      password: 'AdminMauli2026!',
    };

    const res = await request(
      {
        hostname: 'localhost',
        port: 3000,
        path: '/api/auth/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      loginPayload
    );

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}: ${res.body}`);
    const cookieHeader = res.headers['set-cookie'];
    if (!cookieHeader || !cookieHeader.some((c) => c.includes('mauli_admin_token'))) {
      throw new Error('Admin cookie not received');
    }
    adminCookie = cookieHeader[0].split(';')[0];
  });

  // 7. Admin Session Check
  await test('Admin Session Verification (GET /api/auth/me)', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/auth/me',
      method: 'GET',
      headers: { Cookie: adminCookie },
    });

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    if (!data.authenticated || data.user.email !== 'admin@mauliweb.co') {
      throw new Error('Session validation failed');
    }
  });

  // 8. Verify the 4 Draft Showcase Projects
  await test('Portfolio API: Verify 4 initial draft showcase projects', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 3000,
      path: '/api/portfolio?status=all&admin=true',
      method: 'GET',
      headers: { Cookie: adminCookie },
    });

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    const data = JSON.parse(res.body);
    const projects = data.projects;
    if (!projects || projects.length < 4) {
      throw new Error(`Expected at least 4 initial draft projects, got ${projects?.length}`);
    }

    const titles = projects.map((p) => p.title);
    if (
      !titles.includes('Maison Élora') ||
      !titles.includes('Atelier North') ||
      !titles.includes('Verde Living') ||
      !titles.includes('FlowPilot')
    ) {
      throw new Error(`Missing one of 4 required showcase projects. Found: ${titles.join(', ')}`);
    }

    // Verify draft status and placeholder flag
    const maison = projects.find((p) => p.title === 'Maison Élora');
    if (maison.status !== 'draft' || !maison.isPlaceholder) {
      throw new Error('Maison Élora should be draft and flagged as placeholder');
    }
  });

  // 9. Full Portfolio CRUD Cycle
  let testProjectId = '';
  await test('Portfolio CRUD: Create New Project', async () => {
    const newProj = {
      title: 'Aura Health Portal',
      slug: 'aura-health-portal',
      shortDescription: 'Modern telehealth and patient monitoring dashboard application.',
      fullCaseStudy: 'Detailed case study about engineering a HIPAA-compliant Next.js portal.',
      industry: 'Healthcare Technology',
      category: 'Web Applications',
      platform: 'Custom',
      coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
      galleryImages: [],
      liveUrl: 'https://aurahealth.example.com',
      technologies: ['Next.js', 'TypeScript', 'MongoDB'],
      keyFeatures: ['Telehealth Consultation', 'EHR Sync'],
      projectDuration: '6 Weeks',
      isFeatured: false,
      status: 'draft',
      displayOrder: 10,
      isPlaceholder: false,
    };

    const res = await request(
      {
        hostname: 'localhost',
        port: 3000,
        path: '/api/portfolio',
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      newProj
    );

    if (res.statusCode !== 201) throw new Error(`Expected 201, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    testProjectId = data.project._id || data.project.id;
  });

  await test('Portfolio CRUD: Update Project', async () => {
    const res = await request(
      {
        hostname: 'localhost',
        port: 3000,
        path: `/api/portfolio/${testProjectId}`,
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      { isFeatured: true, projectDuration: '7 Weeks' }
    );

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    if (!data.project.isFeatured || data.project.projectDuration !== '7 Weeks') {
      throw new Error('Update did not apply properly');
    }
  });

  await test('Portfolio CRUD: Delete Project', async () => {
    const res = await request({
      hostname: 'localhost',
      port: 3000,
      path: `/api/portfolio/${testProjectId}`,
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  // 10. Inquiries CRM Pipeline Update
  await test('Inquiries CRM: Advance Lead Status to Qualified and Add Notes', async () => {
    const res = await request(
      {
        hostname: 'localhost',
        port: 3000,
        path: `/api/inquiries/${createdInquiryId}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      { status: 'Qualified', adminNotes: 'Spoke with Julian; scheduled initial Squarespace wireframe review.' }
    );

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    if (data.inquiry.status !== 'Qualified' || !data.inquiry.adminNotes) {
      throw new Error('Inquiry status update failed');
    }
  });

  // 11. Sitemap & Robots
  await test('Sitemap (GET /sitemap.xml)', async () => {
    const res = await request({ hostname: 'localhost', port: 3000, path: '/sitemap.xml', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  await test('Robots (GET /robots.txt)', async () => {
    const res = await request({ hostname: 'localhost', port: 3000, path: '/robots.txt', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  console.log(`\n--- ALL TESTS COMPLETED. FAILURES: ${failures} ---`);
  if (failures > 0) process.exit(1);
}

runTests();
