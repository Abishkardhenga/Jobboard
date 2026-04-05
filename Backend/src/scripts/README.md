# Database Seeding

## Overview
The seed script populates the database with sample data for testing and development purposes.

## Usage

```bash
npm run seed
```

## What Gets Seeded

### 10 Users
- **Four named demo accounts** (one per role), plus **six extra users** for volume testing.
- **All users share password:** `password123`
- **Primary emails:** `freelancer.demo@jobboard.test`, `client.demo@jobboard.test`, `jobseeker.demo@jobboard.test`, `jobprovider.demo@jobboard.test`, and `extra.user1@jobboard.test` … `extra.user6@jobboard.test`
- A full copy-paste list lives at the repo root: `dev-credentials/test-accounts.txt`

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

Use the four **demo** emails in `dev-credentials/test-accounts.txt`, or any `extra.user*@jobboard.test` account from the seed output. Password is always `password123`.

## Testing Scenarios

### Test as Freelancer (`freelancer.demo@jobboard.test`, or extra users with freelancer role)
- View and manage your services
- Accept orders from clients
- Track payments

### Test as Client (`client.demo@jobboard.test`, or extra users with client role)
- Browse services
- Create orders
- Make payments

### Test as Job Seeker (`jobseeker.demo@jobboard.test`, or extra users with jobseeker role)
- Browse jobs
- Apply for positions
- Track application status

### Test as Job Provider (`jobprovider.demo@jobboard.test`, or extra users with jobprovider role)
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
