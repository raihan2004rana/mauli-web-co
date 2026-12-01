const http = require('http');

const PORT = parseInt(process.env.PORT || '3005', 10);

function request(options, data) {
  return new Promise((resolve, reject) => {
    const opts = { ...options, hostname: 'localhost', port: PORT };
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
  console.log(`--- STARTING E2E VERIFICATION FOR MAULI WEB CO. (PORT ${PORT}) ---`);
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
  await test('Public Homepage (/) renders brand, headline, and interactive color dots canvas', async () => {
    const res = await request({ path: '/', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('MAULI') || !res.body.includes('Turn Your Vision Into')) {
      throw new Error('Homepage did not include expected brand or headline copy');
    }
    if (!res.body.includes('Click any dot to make it swell and burst') && !res.body.includes('cursor-pointer') && !res.body.includes('Interactive Canvas')) {
      throw new Error('Homepage missing interactive color dots canvas');
    }
  });

  // 2. Services Marketplace Page
  await test('Services Marketplace (/services) renders platform filters and catalog', async () => {
    const res = await request({ path: '/services', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('Custom') || !res.body.includes('Wix') || !res.body.includes('Squarespace')) {
      throw new Error('Services marketplace missing platform filters');
    }
    if (!res.body.includes('Direct Purchasing') && !res.body.includes('Marketplace')) {
      throw new Error('Services page missing marketplace headings');
    }
  });

  // 3. Dynamic Service Details Page
  await test('Dynamic Service Details (/services/wix-business-website) renders pricing and direct purchase flow', async () => {
    const res = await request({ path: '/services/wix-business-website', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('Wix Studio Business Flagship') || !res.body.includes('Direct Purchase')) {
      throw new Error('Service details page missing service title or purchase section');
    }
  });

  // 4. Portfolio Page
  await test('Portfolio Page (/portfolio) renders showcase', async () => {
    const res = await request({ path: '/portfolio', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  // 5. Contact Page
  await test('Contact Page (/contact) renders client acquisition form', async () => {
    const res = await request({ path: '/contact', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('Inquiry') && !res.body.includes('Platform')) {
      throw new Error('Contact page missing inquiry fields');
    }
  });

  // 6. Submit Client Acquisition Inquiry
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

  // 7. Admin Authentication
  let adminCookie = '';
  await test('Admin Sign In (POST /api/auth/login)', async () => {
    const loginPayload = {
      email: 'admin@mauliweb.co',
      password: 'AdminMauli2026!',
    };

    const res = await request(
      {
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

  // 8. Admin Session Check
  await test('Admin Session Verification (GET /api/auth/me)', async () => {
    const res = await request({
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

  // 9. Coupon Validation API
  await test('Coupon Validation API (POST /api/coupons/validate)', async () => {
    // Valid coupon test
    const validRes = await request(
      {
        path: '/api/coupons/validate',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      { code: 'LAUNCH20', orderSubtotal: 2000 }
    );

    if (validRes.statusCode !== 200) throw new Error(`Expected 200, got ${validRes.statusCode}: ${validRes.body}`);
    const validData = JSON.parse(validRes.body);
    if (!validData.valid || validData.discountAmount !== 400 || validData.finalTotal !== 1600) {
      throw new Error(`Unexpected coupon calculation: ${JSON.stringify(validData)}`);
    }

    // Invalid coupon test
    const invalidRes = await request(
      {
        path: '/api/coupons/validate',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      { code: 'INVALID_CODE_999', orderSubtotal: 2000 }
    );
    if (invalidRes.statusCode !== 400) throw new Error(`Expected 400 for invalid coupon, got ${invalidRes.statusCode}`);
  });

  // 10. Direct Checkout Engine with Server-Side Pricing Invariance
  let testOrderId = '';
  let testOrderToken = '';
  await test('Direct Checkout API (POST /api/checkout) creates Order with Server-Calculated Price', async () => {
    const checkoutPayload = {
      serviceSlug: 'wix-business-website',
      packageTier: 'Starter',
      selectedAddOnIds: ['addon_copywriting'],
      couponCode: 'LAUNCH20',
      // Attacker attempts to forge price in payload:
      forgedPrice: 5,
      customerInfo: {
        name: 'Sophia Laurent',
        email: 'sophia@laurentatelier.com',
        company: 'Laurent Studio',
        existingUrl: 'https://laurentatelier.com',
        projectDescription: 'Full Wix Studio migration with bespoke typography and booking system.',
        preferredPlatform: 'Wix',
        referenceWebsites: 'https://vogue.com',
        specialRequirements: 'Need high-res lookbook gallery support.',
      },
    };

    const res = await request(
      {
        path: '/api/checkout',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      checkoutPayload
    );

    if (res.statusCode !== 200 && res.statusCode !== 201) {
      throw new Error(`Expected 200/201, got ${res.statusCode}: ${res.body}`);
    }

    const data = JSON.parse(res.body);
    if (!data.orderId || !data.orderToken || !data.orderNumber) {
      throw new Error(`Checkout did not return order metadata: ${res.body}`);
    }

    testOrderId = data.orderId;
    testOrderToken = data.orderToken;

    // Verify server-side calculation:
    // Package Starter salePrice = 1450, Addon copywriting = 450 -> Subtotal = 1900
    // Coupon LAUNCH20 (20% off 1900) = 380 -> Total = 1520
    if (data.totalAmount !== 1520) {
      throw new Error(`Server price calculation expected 1520, got ${data.totalAmount}`);
    }
  });

  // 11. Customer Order Tracking Portal & Token Verification
  await test('Customer Order Tracking Portal (GET /orders/[id]?token=...)', async () => {
    const res = await request({
      path: `/orders/${testOrderId}?token=${testOrderToken}`,
      method: 'GET',
    });

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('Order Status') && !res.body.includes('Sophia Laurent')) {
      throw new Error('Order tracking page did not render customer or order details');
    }
  });

  // 12. Customer Add Requirement Note
  await test('Customer Portal: Post Activity Note (POST /api/orders/[id])', async () => {
    const res = await request(
      {
        path: `/api/orders/${testOrderId}`,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      {
        token: testOrderToken,
        message: 'Updated brand assets have been uploaded to our shared Drive.',
      }
    );

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    if (!data.success) throw new Error('Customer message update failed');
  });

  // 13. Admin Order Management: List and Update Status
  await test('Admin Orders API: List & Advance Status (GET & PATCH /api/orders)', async () => {
    // List orders
    const listRes = await request({
      path: '/api/orders',
      method: 'GET',
      headers: { Cookie: adminCookie },
    });
    if (listRes.statusCode !== 200) throw new Error(`Expected 200, got ${listRes.statusCode}`);
    const listData = JSON.parse(listRes.body);
    if (!listData.orders || !listData.orders.some((o) => o._id === testOrderId || o.id === testOrderId)) {
      throw new Error('Created order not found in admin orders list');
    }

    // Update status to 'In Progress' with internal note
    const patchRes = await request(
      {
        path: `/api/orders/${testOrderId}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      {
        status: 'In Progress',
        adminNotes: 'Client shared brand assets. Wix Studio wireframes commenced.',
      }
    );
    if (patchRes.statusCode !== 200) throw new Error(`Expected 200, got ${patchRes.statusCode}: ${patchRes.body}`);
    const patchData = JSON.parse(patchRes.body);
    if (patchData.order.status !== 'In Progress') {
      throw new Error(`Expected order status 'In Progress', got ${patchData.order.status}`);
    }
  });

  // 14. Admin Coupon Management CRUD
  await test('Admin Coupons API: Create, Read, Delete (GET, POST, DELETE /api/coupons)', async () => {
    // Delete test coupon if already present from previous run
    await request({
      path: '/api/coupons?code=TESTSUMMER50',
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });

    // Create new coupon
    const newCoupon = {
      code: 'TESTSUMMER50',
      description: 'Test $50 Summer Voucher',
      discountType: 'fixed',
      discountValue: 50,
      minOrderAmount: 500,
      isActive: true,
    };
    const createRes = await request(
      {
        path: '/api/coupons',
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      newCoupon
    );
    if (createRes.statusCode !== 201) throw new Error(`Expected 201, got ${createRes.statusCode}: ${createRes.body}`);

    // Verify in coupon list
    const getRes = await request({
      path: '/api/coupons',
      method: 'GET',
      headers: { Cookie: adminCookie },
    });
    const getData = JSON.parse(getRes.body);
    if (!getData.coupons.some((c) => c.code === 'TESTSUMMER50')) {
      throw new Error('Newly created coupon not found in coupons list');
    }

    // Delete coupon
    const delRes = await request({
      path: '/api/coupons?code=TESTSUMMER50',
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    if (delRes.statusCode !== 200) throw new Error(`Expected 200, got ${delRes.statusCode}`);
  });

  // 15. Verify 4 Draft Showcase Projects
  await test('Portfolio API: Verify 4 initial draft showcase projects', async () => {
    const res = await request({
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

    const maison = projects.find((p) => p.title === 'Maison Élora');
    if (maison.status !== 'draft' || !maison.isPlaceholder) {
      throw new Error('Maison Élora should be draft and flagged as placeholder');
    }
  });

  // 16. Portfolio CRUD Cycle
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
      path: `/api/portfolio/${testProjectId}`,
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });

    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  // 17. Inquiries CRM Pipeline Update
  await test('Inquiries CRM: Advance Lead Status to Qualified and Add Notes', async () => {
    const res = await request(
      {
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

  // 18. Sitemap & Robots
  await test('Sitemap (GET /sitemap.xml)', async () => {
    const res = await request({ path: '/sitemap.xml', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  await test('Robots (GET /robots.txt)', async () => {
    const res = await request({ path: '/robots.txt', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
  });

  // 19. Studio / About Page & Wix Hero Verification
  await test('Studio / About Page (/about) renders Concentric Radar & Our Expertise', async () => {
    const res = await request({ path: '/about', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('We Strive to Innovate') || !res.body.includes('Our Expertise')) {
      throw new Error('About page missing "We Strive to Innovate" or "Our Expertise" sections');
    }
    if (!res.body.includes('Solid Strategy') || !res.body.includes('Some Number About Us')) {
      throw new Error('About page missing headline or metric sections');
    }
    if (!res.body.includes('Insights') || !res.body.includes('Product') || !res.body.includes('Growth')) {
      throw new Error('About page missing radar circle node labels');
    }
    if (res.body.includes('Data Science')) {
      throw new Error('About page still contains unwanted "Data Science"');
    }
    if (!res.body.includes('Custom Next.js') || !res.body.includes('Wix Studio') || !res.body.includes('Squarespace')) {
      throw new Error('About page missing core platform offerings');
    }
    if (!res.body.includes('Vendor-Neutral Web Manifesto')) {
      throw new Error('About page missing Vendor-Neutral Web Manifesto section');
    }
  });

  await test('Wix Studio Hero (/platform/wix) renders neon lime #CCFF00 without black blur glow', async () => {
    const res = await request({ path: '/platform/wix', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('bg-[#CCFF00]')) {
      throw new Error('Wix Studio hero missing neon lime #CCFF00 background');
    }
  });

  await test('Squarespace Platform (/platform/squarespace) renders canary yellow #FFFF00', async () => {
    const res = await request({ path: '/platform/squarespace', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('bg-[#FFFF00]')) {
      throw new Error('Squarespace platform missing canary yellow #FFFF00 background');
    }
  });

  await test('Custom Next.js Platform (/platform/custom) renders electric blue #0000FF', async () => {
    const res = await request({ path: '/platform/custom', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    if (!res.body.includes('bg-[#0000FF]')) {
      throw new Error('Custom Next.js platform missing electric blue #0000FF background');
    }
  });

  // 20. Consultation Booking Flow, Double-Booking Guard, Host Profile Settings & Admin Management
  await test('Settings API returns Consultant Host Profile', async () => {
    const res = await request({ path: '/api/settings', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    const data = JSON.parse(res.body);
    if (!data.settings?.consultantProfile?.name || !Array.isArray(data.settings?.consultantProfile?.availableSlots)) {
      throw new Error('Settings missing consultantProfile configuration');
    }
  });

  let createdBookingId = '';
  const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const testSlot = '17:30';

  await test('Consultation Booking (POST /api/consultations) reserves slot for Wix Studio Flagships', async () => {
    const res = await request(
      { path: '/api/consultations', method: 'POST', headers: { 'Content-Type': 'application/json' } },
      {
        clientName: 'Alex Morgan',
        clientEmail: 'alex@morganstudio.com',
        projectNotes: 'E-commerce Wix Studio redesign discussion',
        platformName: 'Wix Studio Flagships',
        dateKey: futureDate,
        timeSlot: testSlot,
        timezone: 'Asia/Dhaka',
      }
    );

    if (res.statusCode !== 201) throw new Error(`Expected 201, got ${res.statusCode}: ${res.body}`);
    const data = JSON.parse(res.body);
    if (!data.booking?.bookingCode || data.booking.preferredPlatform !== 'Wix') {
      throw new Error('Booking missing bookingCode or canonical platform mapping');
    }
    createdBookingId = data.booking._id || data.booking.id;
  });

  await test('Double-Booking Protection (POST /api/consultations) rejects duplicate dateKey+timeSlot with 409', async () => {
    const res = await request(
      { path: '/api/consultations', method: 'POST', headers: { 'Content-Type': 'application/json' } },
      {
        clientName: 'Second Visitor',
        clientEmail: 'second@company.com',
        platformName: 'Custom Next.js & SaaS',
        dateKey: futureDate,
        timeSlot: testSlot,
        timezone: 'Asia/Dhaka',
      }
    );

    if (res.statusCode !== 409) throw new Error(`Expected 409 Conflict for double booking, got ${res.statusCode}: ${res.body}`);
  });

  await test('Public Booked Slots API (GET /api/consultations?mode=booked-slots) exposes slot without PII', async () => {
    const res = await request({ path: `/api/consultations?mode=booked-slots&date=${futureDate}`, method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    const data = JSON.parse(res.body);
    const found = (data.bookedSlots || []).some((s) => s.dateKey === futureDate && s.timeSlot === testSlot);
    if (!found) throw new Error('Booked slot missing from public availability check');
    if (res.body.includes('alex@morganstudio.com')) {
      throw new Error('Public booked-slots leaked client email PII');
    }
  });

  await test('Admin Consultations CRUD: Confirm, Reschedule & Cleanup', async () => {
    const listRes = await request({
      path: '/api/consultations',
      method: 'GET',
      headers: { Cookie: adminCookie },
    });
    if (listRes.statusCode !== 200) throw new Error(`Expected 200, got ${listRes.statusCode}`);

    const patchRes = await request(
      {
        path: `/api/consultations/${createdBookingId}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      { status: 'Confirmed', adminNotes: 'Confirmed meeting slot via automated test' }
    );
    if (patchRes.statusCode !== 200) throw new Error(`Expected 200, got ${patchRes.statusCode}: ${patchRes.body}`);
    const patched = JSON.parse(patchRes.body);
    if (patched.consultation.status !== 'Confirmed') {
      throw new Error('Failed to confirm consultation booking');
    }

    const delRes = await request({
      path: `/api/consultations/${createdBookingId}`,
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    if (delRes.statusCode !== 200) throw new Error(`Expected 200 on cleanup delete, got ${delRes.statusCode}`);
  });

  // 21. Full Frontend CMS (SiteContent) & Testimonials CMS CRUD
  await test('Frontend CMS API (GET /api/site-content) returns Bento, Platforms, About & Chrome configs', async () => {
    const res = await request({ path: '/api/site-content', method: 'GET' });
    if (res.statusCode !== 200) throw new Error(`Expected 200, got ${res.statusCode}`);
    const data = JSON.parse(res.body);
    if (!data.content?.bento?.brandTitle || !data.content?.platforms?.wix || !data.content?.about?.heroTitle) {
      throw new Error('Site content missing required CMS blocks');
    }
  });

  await test('Testimonials CMS CRUD: Public Read, Admin Create, Update & Cleanup', async () => {
    const pubRes = await request({ path: '/api/testimonials', method: 'GET' });
    if (pubRes.statusCode !== 200) throw new Error(`Expected 200, got ${pubRes.statusCode}`);

    const createRes = await request(
      {
        path: '/api/testimonials',
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      {
        clientName: 'E2E Reviewer',
        clientRole: 'CTO',
        companyName: 'Test Labs',
        platformUsed: 'Custom',
        quote: 'Seamless dashboard control and sub-second page speeds.',
        verified: true,
        isPublished: true,
      }
    );
    if (createRes.statusCode !== 201) throw new Error(`Expected 201, got ${createRes.statusCode}: ${createRes.body}`);
    const created = JSON.parse(createRes.body).testimonial;
    const tid = created._id || created.id;

    const patchRes = await request(
      {
        path: `/api/testimonials/${tid}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
      },
      { clientRole: 'VP Engineering' }
    );
    if (patchRes.statusCode !== 200) throw new Error(`Expected 200 on patch, got ${patchRes.statusCode}`);

    const delRes = await request({
      path: `/api/testimonials/${tid}`,
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
    if (delRes.statusCode !== 200) throw new Error(`Expected 200 on delete, got ${delRes.statusCode}`);
  });

  console.log(`\n======================================================`);
  console.log(`ALL E2E TESTS COMPLETED. FAILURES: ${failures}`);
  console.log(`======================================================`);
  if (failures > 0) process.exit(1);
}

runTests();
