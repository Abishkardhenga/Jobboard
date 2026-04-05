// User & Auth Types
export interface User {
  _id: string
  name: string
  email: string
  phone?: string
  esewa_id?: string
  profile_type: 'Individual' | 'Company'
  platform?: 'freelancing' | 'jobportal'
  role?: 'freelancer' | 'client' | 'jobseeker' | 'jobprovider'
  created_at: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  phone?: string
  profile_type?: 'Individual' | 'Company'
  platform?: 'freelancing' | 'jobportal'
  role?: 'freelancer' | 'client' | 'jobseeker' | 'jobprovider'
  interests?: string[]
  esewa_id?: string
}

export interface AuthResponse {
  success: boolean
  message: string
  user: User
  accessToken: string
  refreshToken?: string
}

// Job Types
export interface Job {
  _id: string
  posted_by: string
  title: string
  company: string
  description: string
  location: string
  salary: string
  salaryType: 'yearly' | 'monthly' | 'hourly'
  job_type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship'
  experienceLevel: 'entry' | 'intermediate' | 'senior' | 'lead'
  requirements?: string
  benefits?: string
  posted_date: string
  createdAt: string
  updatedAt: string
}

export interface CreateJobRequest {
  title: string
  company: string
  description: string
  location: string
  salary: string
  salaryType: 'yearly' | 'monthly' | 'hourly'
  job_type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship'
  experienceLevel: 'entry' | 'intermediate' | 'senior' | 'lead'
  requirements?: string
  benefits?: string
}

// Service Types
export interface Service {
  _id: string
  user_id: string
  title: string
  category: 'web-development' | 'mobile-development' | 'design' | 'writing' | 'marketing' | 'video' | 'music' | 'business'
  description: string
  price: number
  deliveryTime: number
  tags?: string[]
  images?: string[]
  status: 'active' | 'inactive' | 'paused' | 'completed'
  created_at: string
  createdAt: string
  updatedAt: string
}

export interface CreateServiceRequest {
  title: string
  category: 'web-development' | 'mobile-development' | 'design' | 'writing' | 'marketing' | 'video' | 'music' | 'business'
  description: string
  price: number
  deliveryTime: number
  tags?: string[]
  images?: string[]
  status?: 'active' | 'inactive' | 'paused' | 'completed'
}

// Application Types
export interface Application {
  _id: string
  job_id: string | Job
  applicant_id: string | User
  user_id?: string | User
  status: string
  applied_date?: string
  appliedAt?: string
  apply_date?: string
  cv?: string
  coverLetter?: string
  createdAt: string
  updatedAt: string
}

export interface CreateApplicationRequest {
  job_id: string
  cv?: string
  coverLetter?: string
}

// Service Application Types
export interface ServiceApplication {
  _id: string
  service_id: string | Service
  applicant_id: string | User
  status: string
  apply_date?: string
  appliedAt?: string
  proposal: string
  proposedPrice?: number
  deliveryTime?: number
  portfolio?: string
  createdAt: string
  updatedAt: string
}

export interface CreateServiceApplicationRequest {
  service_id: string
  proposal: string
  proposedPrice?: number
  deliveryTime?: number
  portfolio?: string
}

// Order Types
export interface Order {
  _id: string
  service_id: string
  buyer_id: string
  seller_id: string
  status: string
  total_amount: number
  createdAt: string
  updatedAt: string
}

export interface CreateOrderRequest {
  service_id: string
}

// Payment Types
export interface Payment {
  _id: string
  order_id: string
  transaction_id: string
  amount: number
  status: string
  payment_method: string
  createdAt: string
  updatedAt: string
}

export interface InitiatePaymentRequest {
  order_id: string
}

// Generic API Response
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
}

// Pagination
export interface PaginatedResponse<T> {
  success: boolean
  data?: T[]
  jobs?: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}
