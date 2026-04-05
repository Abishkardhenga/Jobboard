# API Integration Guide

## Overview
This directory contains all API service functions organized by resource type. All API calls are typed with TypeScript for better developer experience.

## Configuration
- Base URL is configured in `.env` as `VITE_API_BASE_URL`
- Currently set to: `http://localhost:5001/api/v1`
- Authentication token is automatically included in requests via axios interceptor

## Available Services

### Authentication (`authApi`)
```typescript
import { authApi } from '@/services/api'

// Register
const response = await authApi.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  platform: 'freelancing',
  role: 'freelancer',
})

// Login
const response = await authApi.login({
  email: 'john@example.com',
  password: 'password123',
})

// Get Profile
const profile = await authApi.getProfile()

// Logout
await authApi.logout()
```

### Jobs (`jobsApi`)
```typescript
import { jobsApi } from '@/services/api'

// Create Job
const job = await jobsApi.create({
  title: 'Senior Node.js Developer',
  company: 'Tech Corp Inc.',
  description: 'Looking for experienced developer...',
  location: 'Kathmandu',
  salary: '80,000 - 120,000',
  salaryType: 'yearly',
  job_type: 'full-time',
  experienceLevel: 'senior',
  requirements: '5+ years of experience...',
  benefits: 'Health insurance, 401k...',
})

// Get All Jobs (with pagination)
const jobs = await jobsApi.getAll({ page: 1, limit: 10 })

// Get My Jobs
const myJobs = await jobsApi.getMyJobs()

// Get Job by ID
const job = await jobsApi.getById('job_id')

// Update Job
const updated = await jobsApi.update('job_id', { salary: '90,000 - 130,000' })

// Delete Job
await jobsApi.delete('job_id')
```

### Services (`servicesApi`)
```typescript
import { servicesApi } from '@/services/api'

// Create Service
const service = await servicesApi.create({
  title: 'Professional Logo Design',
  category: 'design',
  description: 'I will design a unique logo...',
  price: 5000,
  deliveryTime: 3,
  tags: ['logo', 'design', 'branding'],
  images: [],
  status: 'active',
})

// Get All Services (with pagination)
const services = await servicesApi.getAll({ page: 1, limit: 10 })

// Get My Services
const myServices = await servicesApi.getMyServices()

// Get Service by ID
const service = await servicesApi.getById('service_id')

// Update Service
const updated = await servicesApi.update('service_id', { price: 6000 })

// Delete Service
await servicesApi.delete('service_id')
```

### Applications (`applicationsApi`)
```typescript
import { applicationsApi } from '@/services/api'

// Apply for Job
const application = await applicationsApi.create({
  job_id: 'job_id_here',
})

// Get My Applications
const myApplications = await applicationsApi.getMyApplications()

// Get Application by ID
const application = await applicationsApi.getById('application_id')

// Update Application Status
const updated = await applicationsApi.updateStatus('application_id', 'accepted')

// Delete Application
await applicationsApi.delete('application_id')
```

### Orders (`ordersApi`)
```typescript
import { ordersApi } from '@/services/api'

// Create Order
const order = await ordersApi.create({
  service_id: 'service_id_here',
})

// Get My Orders
const myOrders = await ordersApi.getMyOrders()

// Get Order by ID
const order = await ordersApi.getById('order_id')

// Update Order Status
const updated = await ordersApi.updateStatus('order_id', 'completed')

// Cancel Order
await ordersApi.cancel('order_id')
```

### Payments (`paymentsApi`)
```typescript
import { paymentsApi } from '@/services/api'

// Initiate Payment
const payment = await paymentsApi.initiate({
  order_id: 'order_id_here',
})

// Get My Payments
const sentPayments = await paymentsApi.getMyPayments('sent')
const receivedPayments = await paymentsApi.getMyPayments('received')

// Get Payment by ID
const payment = await paymentsApi.getById('payment_id')

// Verify Payment
const verified = await paymentsApi.verify('transaction_id')
```

## Using with React Query

All API functions return promises, making them perfect for use with React Query:

```typescript
import { useQuery, useMutation } from '@tanstack/react-query'
import { jobsApi } from '@/services/api'

// Fetch data
const { data, isLoading, error } = useQuery({
  queryKey: ['jobs'],
  queryFn: () => jobsApi.getAll({ page: 1, limit: 10 }),
})

// Mutate data
const createJob = useMutation({
  mutationFn: jobsApi.create,
  onSuccess: () => {
    // Refetch jobs or show success message
  },
})

// Usage
createJob.mutate({
  title: 'New Job',
  // ... other fields
})
```

## Error Handling

All API functions throw errors that can be caught:

```typescript
try {
  const response = await authApi.login({ email, password })
} catch (error: any) {
  console.error('Error:', error.response?.data?.message)
  // Handle error
}
```

## TypeScript Types

All request/response types are defined in `/src/types/api.ts`:
- `User`, `Job`, `Service`, `Application`, `Order`, `Payment`
- Request types: `LoginRequest`, `RegisterRequest`, `CreateJobRequest`, etc.
- Response types: `ApiResponse<T>`, `AuthResponse`, `PaginatedResponse<T>`

## Token Management

Tokens are automatically:
- Stored in cookies on successful login/register
- Included in API requests via axios interceptor
- Removed on logout

Token is stored as `access_token` cookie with 7 days expiry.
