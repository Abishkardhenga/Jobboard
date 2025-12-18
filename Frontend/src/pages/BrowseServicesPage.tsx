import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { SectionNav } from '@/components/ui/section-nav'
import { Search, Filter, Star, Clock, DollarSign, User } from 'lucide-react'

// Sample data - replace with API call later
const sampleServices = [
  {
    id: 1,
    title: 'Professional Website Design & Development',
    seller: 'John Doe',
    rating: 4.9,
    reviews: 245,
    price: 150,
    deliveryTime: '3 Days',
    category: 'Web Development',
    image: '🌐'
  },
  {
    id: 2,
    title: 'Mobile App Development (iOS & Android)',
    seller: 'Sarah Smith',
    rating: 5.0,
    reviews: 189,
    price: 500,
    deliveryTime: '7 Days',
    category: 'Mobile Development',
    image: '📱'
  },
  {
    id: 3,
    title: 'Logo Design & Brand Identity Package',
    seller: 'Mike Johnson',
    rating: 4.8,
    reviews: 356,
    price: 80,
    deliveryTime: '2 Days',
    category: 'Design',
    image: '🎨'
  },
  {
    id: 4,
    title: 'SEO Optimization & Digital Marketing',
    seller: 'Emily Davis',
    rating: 4.7,
    reviews: 198,
    price: 200,
    deliveryTime: '5 Days',
    category: 'Marketing',
    image: '📈'
  },
  {
    id: 5,
    title: 'Content Writing & Copywriting Services',
    seller: 'Alex Brown',
    rating: 4.9,
    reviews: 412,
    price: 50,
    deliveryTime: '1 Day',
    category: 'Writing',
    image: '✍️'
  },
  {
    id: 6,
    title: 'Video Editing & Motion Graphics',
    seller: 'Chris Wilson',
    rating: 5.0,
    reviews: 276,
    price: 120,
    deliveryTime: '4 Days',
    category: 'Video',
    image: '🎬'
  }
]

export function BrowseServicesPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  return (
    <DashboardLayout title="Browse Services" role="Client">
      {/* Section Navigation */}
      <SectionNav userRole="client" />

      <div className="space-y-6">
        {/* Search & Filter Section */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-64 pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="web-development">Web Development</option>
                <option value="mobile-development">Mobile Development</option>
                <option value="design">Design & Graphics</option>
                <option value="writing">Writing & Translation</option>
                <option value="marketing">Digital Marketing</option>
                <option value="video">Video & Animation</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-slate-600 dark:text-slate-400">
            Showing <span className="font-semibold text-slate-900 dark:text-white">{sampleServices.length}</span> services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleServices.map((service) => (
            <div
              key={service.id}
              className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Service Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                {service.image}
              </div>

              {/* Service Info */}
              <div className="p-6">
                {/* Category Badge */}
                <div className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium mb-3">
                  {service.category}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>

                {/* Seller Info */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{service.seller}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {service.rating}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-500">
                    ({service.reviews} reviews)
                  </span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                    <Clock className="w-4 h-4" />
                    <span>{service.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    <span className="text-xl font-bold text-slate-900 dark:text-white">
                      {service.price}
                    </span>
                  </div>
                </div>

                {/* Order Button */}
                <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Order Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (when no results) */}
        {sampleServices.length === 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <Search className="w-16 h-16 mx-auto text-slate-400 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              No services found
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
