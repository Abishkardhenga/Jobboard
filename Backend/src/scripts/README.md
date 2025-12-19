# Database Seeding

## Overview
The seed script populates the database with sample data for testing and development purposes.

## Usage

```bash
npm run seed
```

## What Gets Seeded

### 10 Users
- **Roles distributed:**
  - Freelancers (user1, user5, user9)
  - Clients (user2, user6)
  - Job Seekers (user3, user7)
  - Job Providers (user4, user8, user10)

- **All users have:**
  - Password: `password123`
  - Email: `user1@example.com` through `user10@example.com`
  - Phone numbers and eSewa IDs

### 10 Jobs
- Various job titles (Full Stack Developer, Frontend Developer, etc.)
- Different companies
- Multiple locations (Kathmandu, Remote, USA, UK, etc.)
- Various salary ranges and types (yearly, monthly, hourly)
- Different job types (full-time, part-time, contract, freelance, internship)
- Different experience levels (entry, intermediate, senior, lead)
- Complete with requirements and benefits

### 10 Services
- Various categories:
  - Web Development
  - Mobile Development
  - Design & Graphics
  - Writing & Translation
  - Marketing
  - Video Production
  - Music & Audio
  - Business Consulting

- Pricing ranges from 1,000 to 5,500
- Delivery times from 1 to 5 days
- All set to 'active' status
- Tagged for easy searchability

### 10 Applications
- Job seekers applying to different jobs
- Various statuses (pending, accepted, rejected)
- Applied on different dates

### 10 Orders
- Clients ordering services from freelancers
- Different statuses (pending, in_progress, completed, cancelled)
- Order dates spanning multiple days

### 10 Payments
- Linked to orders
- Using eSewa payment method
- Various statuses (pending, completed, failed)
- Includes transaction IDs
- Connects payers (clients) to receivers (freelancers)

## Sample Login Credentials

You can log in with any of these users:

```
Email: user1@example.com
Password: password123
Role: freelancer

Email: user2@example.com
Password: password123
Role: client

Email: user3@example.com
Password: password123
Role: jobseeker

Email: user4@example.com
Password: password123
Role: jobprovider
```

And so on for user5 through user10.

## Testing Scenarios

### Test as Freelancer (user1, user5, user9)
- View and manage your services
- Accept orders from clients
- Track payments

### Test as Client (user2, user6)
- Browse services
- Create orders
- Make payments

### Test as Job Seeker (user3, user7)
- Browse jobs
- Apply for positions
- Track application status

### Test as Job Provider (user4, user8, user10)
- Post job openings
- Review applications
- Manage job listings

## Clearing Data

The seed script automatically clears all existing data before seeding:
- Users
- Jobs
- Services
- Applications
- Orders
- Payments

**Warning:** Running the seed script will delete all existing data in the database!

## Notes

- All passwords are hashed using bcrypt
- Relationships between entities are properly maintained
- Data includes realistic examples for testing
- Some index warnings may appear (can be safely ignored for development)
