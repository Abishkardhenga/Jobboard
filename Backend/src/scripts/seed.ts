import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.model';
import { Job } from '../models/Job.model';
import { Service } from '../models/Service.model';
import { Application } from '../models/Application.model';
import { Order } from '../models/Order.model';
import { Payment } from '../models/Payment.model';
import connectDatabase from '../config/database';

dotenv.config();

// Sample data
const companies = [
  'Tech Solutions Inc.',
  'Digital Innovations',
  'Cloud Systems Ltd.',
  'Software Dynamics',
  'Web Masters Co.',
  'Data Analytics Corp',
  'Mobile Apps Studio',
  'AI Technologies',
  'Cyber Security Plus',
  'DevOps Experts',
];

const jobTitles = [
  'Senior Full Stack Developer',
  'Frontend React Developer',
  'Backend Node.js Engineer',
  'DevOps Engineer',
  'UI/UX Designer',
  'Mobile App Developer',
  'Data Scientist',
  'QA Test Engineer',
  'Product Manager',
  'System Administrator',
];

const serviceCategories = [
  'web-development',
  'mobile-development',
  'design',
  'writing',
  'marketing',
  'video',
  'music',
  'business',
];

const serviceTitles = [
  'Professional Website Development',
  'Mobile App Design & Development',
  'Logo and Brand Identity Design',
  'SEO Content Writing Services',
  'Social Media Marketing Strategy',
  'Video Editing & Production',
  'Music Composition & Production',
  'Business Consulting Services',
  'E-commerce Store Setup',
  'Custom Software Development',
];

const locations = [
  'Kathmandu, Nepal',
  'Pokhara, Nepal',
  'Lalitpur, Nepal',
  'Remote',
  'New York, USA',
  'San Francisco, USA',
  'London, UK',
  'Berlin, Germany',
  'Toronto, Canada',
  'Sydney, Australia',
];

const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to database
    await connectDatabase();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Job.deleteMany({});
    await Service.deleteMany({});
    await Application.deleteMany({});
    await Order.deleteMany({});
    await Payment.deleteMany({});

    // Create Users
    console.log('👥 Creating users...');

    const users = [];
    const roles = ['freelancer', 'client', 'jobseeker', 'jobprovider'];
    const platforms = ['freelancing', 'jobportal'];

    for (let i = 0; i < 10; i++) {
      const role = roles[i % roles.length];
      const platform = role === 'freelancer' || role === 'client' ? 'freelancing' : 'jobportal';

      const user = await User.create({
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        password: 'password123', // Plain text - will be hashed by pre-save hook
        phone: `98${String(i).padStart(8, '0')}`,
        profile_type: i % 2 === 0 ? 'Individual' : 'Company',
        platform,
        role,
        esewa_id: `esewa_${i + 1}`,
      });
      users.push(user);
    }
    console.log(`✅ Created ${users.length} users`);

    // Create Jobs
    console.log('💼 Creating jobs...');
    const jobs = [];
    const jobProviders = users.filter(u => u.role === 'jobprovider');

    for (let i = 0; i < 10; i++) {
      const provider = jobProviders[i % jobProviders.length] || users[0];
      const job = await Job.create({
        posted_by: provider._id,
        title: jobTitles[i],
        company: companies[i],
        description: `We are looking for a talented ${jobTitles[i]} to join our team. This is an excellent opportunity to work on cutting-edge projects and grow your career in a dynamic environment.`,
        location: locations[i],
        salary: `${50000 + i * 10000} - ${80000 + i * 10000}`,
        salaryType: i % 3 === 0 ? 'yearly' : i % 3 === 1 ? 'monthly' : 'hourly',
        job_type: ['full-time', 'part-time', 'contract', 'freelance', 'internship'][i % 5],
        experienceLevel: ['entry', 'intermediate', 'senior', 'lead'][i % 4],
        requirements: `- ${3 + i}+ years of experience\n- Strong problem-solving skills\n- Excellent communication\n- Team player\n- Bachelor's degree or equivalent`,
        benefits: 'Health insurance\n401k matching\nFlexible work hours\nRemote work options\nProfessional development budget\nPaid time off',
      });
      jobs.push(job);
    }
    console.log(`✅ Created ${jobs.length} jobs`);

    // Create Services
    console.log('🛠️  Creating services...');
    const services = [];
    const freelancers = users.filter(u => u.role === 'freelancer');

    for (let i = 0; i < 10; i++) {
      const freelancer = freelancers[i % freelancers.length] || users[0];
      const service = await Service.create({
        user_id: freelancer._id,
        title: serviceTitles[i],
        category: serviceCategories[i % serviceCategories.length],
        description: `Professional ${serviceTitles[i]} service with ${3 + i} years of experience. High quality work, unlimited revisions, and fast delivery guaranteed. Client satisfaction is my top priority.`,
        price: 1000 + i * 500,
        deliveryTime: 1 + (i % 5),
        tags: ['professional', 'quality', 'fast', 'reliable', `tag${i + 1}`],
        images: [],
        status: 'active',
      });
      services.push(service);
    }
    console.log(`✅ Created ${services.length} services`);

    // Create Applications
    console.log('📄 Creating applications...');
    const jobSeekers = users.filter(u => u.role === 'jobseeker');
    const applications = [];

    for (let i = 0; i < 10; i++) {
      const jobSeeker = jobSeekers[i % jobSeekers.length] || users[0];
      const job = jobs[i % jobs.length];

      const application = await Application.create({
        job_id: job._id,
        applicant_id: jobSeeker._id,
        status: ['pending', 'accepted', 'rejected'][i % 3],
        apply_date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
      });
      applications.push(application);
    }
    console.log(`✅ Created ${applications.length} applications`);

    // Create Orders
    console.log('🛒 Creating orders...');
    const clients = users.filter(u => u.role === 'client');
    const orders = [];

    for (let i = 0; i < 10; i++) {
      const client = clients[i % clients.length] || users[0];
      const service = services[i % services.length];

      const order = await Order.create({
        service_id: service._id,
        client_id: client._id,
        status: ['pending', 'in_progress', 'completed', 'cancelled'][i % 4],
        order_date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
      });
      orders.push(order);
    }
    console.log(`✅ Created ${orders.length} orders`);

    // Create Payments
    console.log('💰 Creating payments...');
    const payments = [];

    for (let i = 0; i < 10; i++) {
      const order = orders[i];
      const service = services[i % services.length];
      const seller = await User.findById(service.user_id);
      const client = await User.findById(order.client_id);

      const payment = await Payment.create({
        order_id: order._id,
        payer_id: client?._id,
        receiver_id: seller?._id,
        amount: service.price,
        transaction_id: `TXN${Date.now()}${i}`,
        payment_status: ['pending', 'completed', 'failed'][i % 3],
        payment_method: 'eSewa',
        payment_date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
      });
      payments.push(payment);
    }
    console.log(`✅ Created ${payments.length} payments`);

    // Summary
    console.log('\n📊 Seeding Summary:');
    console.log(`   👥 Users: ${users.length}`);
    console.log(`   💼 Jobs: ${jobs.length}`);
    console.log(`   🛠️  Services: ${services.length}`);
    console.log(`   📄 Applications: ${applications.length}`);
    console.log(`   🛒 Orders: ${orders.length}`);
    console.log(`   💰 Payments: ${payments.length}`);
    console.log('\n✨ Database seeding completed successfully!');
    console.log('\n📝 Sample Login Credentials:');
    console.log('   Email: user1@example.com (or user2@example.com, etc.)');
    console.log('   Password: password123');
    console.log('   Roles: freelancer, client, jobseeker, jobprovider');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed
seedDatabase();
