# Job Board & Freelancing Platform API

Professional-grade Node.js/Express.js REST API with MongoDB for a unified job board and freelancing marketplace platform.

## Features

- **Unified User System**: Single user table supporting both individuals and companies
- **Dual Marketplace**: Job postings and freelance service offerings
- **Secure Authentication**: JWT-based authentication with refresh tokens
- **Payment Integration**: eSewa payment gateway integration
- **Professional Architecture**: Clean separation of concerns with controllers, services, and middleware
- **Type Safety**: Full TypeScript support
- **Validation**: Comprehensive input validation and error handling
- **Optimized Database**: MongoDB with proper indexing for performance

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken) + bcryptjs
- **Payment**: eSewa integration
- **Others**: CORS, cookie-parser, dotenv

## Project Structure

```
Backend/
├── src/
│   ├── config/
│   │   └── database.ts           # MongoDB configuration
│   ├── controllers/
│   │   ├── auth.controller.ts    # Authentication logic
│   │   ├── service.controller.ts # Freelance services
│   │   ├── order.controller.ts   # Service orders
│   │   ├── payment.controller.ts # Payment processing
│   │   ├── job.controller.ts     # Job postings
│   │   └── application.controller.ts # Job applications
│   ├── middleware/
│   │   ├── auth.middleware.ts    # JWT authentication
│   │   ├── error.middleware.ts   # Global error handling
│   │   └── validation.middleware.ts # Input validation
│   ├── models/
│   │   ├── User.model.ts         # User schema
│   │   ├── Service.model.ts      # Freelance service schema
│   │   ├── Order.model.ts        # Order schema
│   │   ├── Payment.model.ts      # Payment schema
│   │   ├── Job.model.ts          # Job posting schema
│   │   └── Application.model.ts  # Job application schema
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── service.routes.ts
│   │   ├── order.routes.ts
│   │   ├── payment.routes.ts
│   │   ├── job.routes.ts
│   │   ├── application.routes.ts
│   │   └── index.ts              # Route aggregator
│   ├── services/
│   │   └── esewa.service.ts      # eSewa payment service
│   ├── utils/
│   │   ├── ApiError.ts           # Custom error class
│   │   ├── ApiResponse.ts        # Standardized responses
│   │   ├── asyncHandler.ts       # Async error wrapper
│   │   ├── jwt.ts                # JWT utilities
│   │   └── validators.ts         # Validation helpers
│   └── index.ts                  # Application entry point
├── .env.example                  # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. **Clone the repository**
```bash
cd Backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Start MongoDB**
```bash
# Make sure MongoDB is running on your system
mongod
```

5. **Run the application**

Development mode with auto-reload:
```bash
npm run dev
```

Build and run production:
```bash
npm run build
npm start
```

## Environment Variables

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/jobboard

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000

# eSewa Payment Gateway Configuration
ESEWA_URL=https://uat.esewa.com.np
ESEWA_SECRET_KEY=your-esewa-secret-key
ESEWA_MERCHANT_CODE=EPAYTEST
ESEWA_SUCCESS_URL=http://localhost:3000/payment/success
ESEWA_FAILURE_URL=http://localhost:3000/payment/failure
```

## API Documentation

Base URL: `http://localhost:5000/api/v1`

### Authentication Endpoints

#### Register User
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9841234567",
  "profile_type": "Individual",
  "esewa_id": "9841234567"
}
```

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/v1/auth/profile
Authorization: Bearer <access_token>
```

#### Refresh Token
```http
POST /api/v1/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "<refresh_token>"
}
```

#### Logout
```http
POST /api/v1/auth/logout
Authorization: Bearer <access_token>
```

### Service Endpoints (Freelancing)

#### Create Service
```http
POST /api/v1/services
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Logo Design Service",
  "description": "Professional logo design with unlimited revisions",
  "price": 5000,
  "status": "active"
}
```

#### Get All Services
```http
GET /api/v1/services?page=1&limit=10&status=active&minPrice=1000&maxPrice=10000&search=logo
```

#### Get Service by ID
```http
GET /api/v1/services/:id
```

#### Get My Services
```http
GET /api/v1/services/my-services
Authorization: Bearer <access_token>
```

#### Update Service
```http
PUT /api/v1/services/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Updated Title",
  "price": 6000
}
```

#### Delete Service
```http
DELETE /api/v1/services/:id
Authorization: Bearer <access_token>
```

### Order Endpoints

#### Create Order
```http
POST /api/v1/orders
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "service_id": "64abc123..."
}
```

#### Get My Orders
```http
GET /api/v1/orders/my-orders?status=pending
Authorization: Bearer <access_token>
```

#### Get Orders for My Services
```http
GET /api/v1/orders/service-orders?status=pending
Authorization: Bearer <access_token>
```

#### Get Order by ID
```http
GET /api/v1/orders/:id
Authorization: Bearer <access_token>
```

#### Update Order Status
```http
PUT /api/v1/orders/:id/status
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "status": "in_progress"
}
```

### Payment Endpoints

#### Initiate Payment
```http
POST /api/v1/payments/initiate
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "order_id": "64abc123..."
}
```

#### Verify Payment
```http
POST /api/v1/payments/verify
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "payment_id": "64abc123...",
  "transaction_id": "esewa_txn_123"
}
```

#### Get My Payments
```http
GET /api/v1/payments/my-payments?type=sent
Authorization: Bearer <access_token>
```

#### Get Payment by ID
```http
GET /api/v1/payments/:id
Authorization: Bearer <access_token>
```

### Job Endpoints

#### Create Job
```http
POST /api/v1/jobs
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Senior Node.js Developer",
  "description": "Looking for an experienced Node.js developer...",
  "location": "Kathmandu",
  "salary": 80000,
  "job_type": "Full-time"
}
```

#### Get All Jobs
```http
GET /api/v1/jobs?page=1&limit=10&job_type=Full-time&location=Kathmandu&minSalary=50000&maxSalary=100000&search=developer
```

#### Get Job by ID
```http
GET /api/v1/jobs/:id
```

#### Get My Jobs
```http
GET /api/v1/jobs/my-jobs
Authorization: Bearer <access_token>
```

#### Update Job
```http
PUT /api/v1/jobs/:id
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "salary": 90000
}
```

#### Delete Job
```http
DELETE /api/v1/jobs/:id
Authorization: Bearer <access_token>
```

### Application Endpoints

#### Apply for Job
```http
POST /api/v1/applications
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "job_id": "64abc123..."
}
```

#### Get My Applications
```http
GET /api/v1/applications/my-applications?status=pending
Authorization: Bearer <access_token>
```

#### Get Applications for My Jobs
```http
GET /api/v1/applications/job-applications?status=pending&job_id=64abc123...
Authorization: Bearer <access_token>
```

#### Get Application by ID
```http
GET /api/v1/applications/:id
Authorization: Bearer <access_token>
```

#### Update Application Status
```http
PUT /api/v1/applications/:id/status
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "status": "accepted"
}
```

## Database Schema

### User
- Single user table for all roles (Individual/Company)
- Supports both job seeking and posting
- Supports both service offering and ordering

### Freelancing Section
- **Service**: User-posted freelance services
- **Order**: Client orders for services
- **Payment**: eSewa payment records

### Job Portal Section
- **Job**: Company/user job postings
- **Application**: User applications for jobs

## Error Handling

All errors follow this structure:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message here"
}
```

Common status codes:
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict
- 500: Internal Server Error

## Security Features

- Password hashing with bcryptjs (12 rounds)
- JWT authentication with access and refresh tokens
- HTTP-only cookies for token storage
- Input validation and sanitization
- MongoDB injection protection
- CORS configuration
- Rate limiting ready (add express-rate-limit)

## Performance Optimizations

- MongoDB indexes on frequently queried fields
- Connection pooling
- Pagination support
- Text search indexes
- Compound indexes for common queries

## Future Enhancements

- File upload for user profiles and service images
- Real-time notifications with Socket.io
- Email service integration
- Advanced search with Elasticsearch
- Rate limiting middleware
- API documentation with Swagger
- Unit and integration tests
- Logging with Winston
- Caching with Redis

## License

ISC
