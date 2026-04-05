// Export all API services
export { authApi } from './auth'
export { jobsApi } from './jobs'
export { servicesApi } from './services'
export { applicationsApi } from './applications'
export { serviceApplicationsApi } from './serviceApplications'
export { ordersApi } from './orders'
export { paymentsApi } from './payments'

// You can also create a combined API object
import { authApi } from './auth'
import { jobsApi } from './jobs'
import { servicesApi } from './services'
import { applicationsApi } from './applications'
import { serviceApplicationsApi } from './serviceApplications'
import { ordersApi } from './orders'
import { paymentsApi } from './payments'

export const api = {
  auth: authApi,
  jobs: jobsApi,
  services: servicesApi,
  applications: applicationsApi,
  serviceApplications: serviceApplicationsApi,
  orders: ordersApi,
  payments: paymentsApi,
}
