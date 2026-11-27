import { getCollection } from './db';
import {
  INITIAL_ADMIN,
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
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

    // 3. Seed Services
    const servicesCol = await getCollection('services');
    const servicesCount = await servicesCol.countDocuments({});
    if (servicesCount === 0) {
      for (const service of INITIAL_SERVICES) {
        await servicesCol.insertOne(service);
      }
      console.log('Seeded initial services.');
    }

    // 4. Seed Pricing
    const pricingCol = await getCollection('pricing');
    const pricingCount = await pricingCol.countDocuments({});
    if (pricingCount === 0) {
      for (const tier of INITIAL_PRICING) {
        await pricingCol.insertOne(tier);
      }
      console.log('Seeded initial pricing tiers.');
    }

    // 5. Seed Settings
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
