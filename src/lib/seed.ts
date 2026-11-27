import { getCollection } from './db';
import {
  INITIAL_ADMIN,
  INITIAL_PROJECTS,
  INITIAL_PRODUCTIZED_SERVICES,
  INITIAL_COUPONS,
  INITIAL_PRICING,
  INITIAL_SETTINGS,
} from './seed-data';

let isSeeded = false;

export async function ensureDbSeeded() {
  if (isSeeded) return;

  try {
    // 1. Seed Admin User
    const usersCol = await getCollection('users');
    const existingAdmin = await usersCol.findOne({ email: INITIAL_ADMIN.email });
    if (!existingAdmin) {
      await usersCol.insertOne(INITIAL_ADMIN);
      console.log('Admin user initialized:', INITIAL_ADMIN.email);
    }

    // 2. Seed Projects (4 initial draft projects)
    const projectsCol = await getCollection('projects');
    const projectCount = await projectsCol.countDocuments({});
    if (projectCount === 0) {
      for (const project of INITIAL_PROJECTS) {
        await projectsCol.insertOne(project);
      }
      console.log('Seeded 4 initial draft projects (unpublished placeholders).');
    }

    // 3. Seed Productized Services
    const servicesCol = await getCollection('services');
    const existingServices = await servicesCol.find({});
    const hasProductized = existingServices.some((s: any) => s.slug && s.packages);
    if (!hasProductized) {
      for (const s of existingServices) {
        if (!s.slug || !s.packages) {
          await servicesCol.deleteOne({ _id: s._id || s.id });
        }
      }
      for (const service of INITIAL_PRODUCTIZED_SERVICES) {
        await servicesCol.insertOne(service);
      }
      console.log('Seeded productized services marketplace catalog.');
    }

    // 4. Seed Coupons
    const couponsCol = await getCollection('coupons');
    const couponsCount = await couponsCol.countDocuments({});
    if (couponsCount === 0) {
      for (const coupon of INITIAL_COUPONS) {
        await couponsCol.insertOne(coupon);
      }
      console.log('Seeded promotional coupons.');
    }

    // 5. Seed Pricing
    const pricingCol = await getCollection('pricing');
    const pricingCount = await pricingCol.countDocuments({});
    if (pricingCount === 0) {
      for (const tier of INITIAL_PRICING) {
        await pricingCol.insertOne(tier);
      }
      console.log('Seeded initial pricing tiers.');
    }

    // 6. Seed Settings
    const settingsCol = await getCollection('settings');
    const settingsCount = await settingsCol.countDocuments({});
    if (settingsCount === 0) {
      await settingsCol.insertOne({ key: 'main_settings', value: INITIAL_SETTINGS });
      console.log('Seeded initial website settings.');
    }

    isSeeded = true;
  } catch (error) {
    console.error('Error during database seeding check:', error);
  }
}
