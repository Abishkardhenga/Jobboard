import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { SectionNav } from '@/components/ui/section-nav'
import { Search, Filter, Star, Clock, DollarSign, User, Upload, X, FileText } from 'lucide-react'
import { useServices } from "@/hooks/useServicesApi"
import { useCreateOrder } from "@/hooks/useOrdersApi"
import { useApplyForService } from "@/hooks/useServiceApplicationsApi"
import { toast } from 'react-hot-toast'

export function BrowseServicesPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Application modal state
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)
  const [proposal, setProposal] = useState("")
  const [proposedPrice, setProposedPrice] = useState("")
  const [deliveryTime, setDeliveryTime] = useState("")
  const [portfolioFile, setPortfolioFile] = useState<File | null>(null)
  const [portfolioBase64, setPortfolioBase64] = useState<string>("")

  const { data: servicesData, isLoading: servicesLoading } = useServices()
  const { mutate: createOrder, isPending: isCreatingOrder } = useCreateOrder()
  const { mutate: applyForService, isPending: isApplying } = useApplyForService()

  // Normalize API shape (PaginatedResponse or array)
  const servicesList = Array.isArray(servicesData)
    ? servicesData
    : servicesData?.data?.services || servicesData?.services || []

  console.log("Services Data (normalized):", servicesList)
  // Filter services based on search and category
  const filteredServices = servicesList.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      false
    const matchesCategory =
      selectedCategory === "all" ||
      service.category?.toLowerCase() === selectedCategory.toLowerCase()

    return matchesSearch && matchesCategory
  })

  const openApplicationModal = (serviceId: string) => {
    setSelectedServiceId(serviceId)
    setShowApplicationModal(true)
    setProposal("")
    setProposedPrice("")
    setDeliveryTime("")
    setPortfolioFile(null)
    setPortfolioBase64("")
  }

  const closeApplicationModal = () => {
    setShowApplicationModal(false)
    setSelectedServiceId(null)
    setProposal("")
    setProposedPrice("")
    setDeliveryTime("")
    setPortfolioFile(null)
    setPortfolioBase64("")
  }

  const handlePortfolioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Portfolio file size must be less than 5MB")
        return
      }

      setPortfolioFile(file)

      // Convert to base64
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setPortfolioBase64(base64String)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleApply = () => {
    if (!selectedServiceId) return

    if (!proposal.trim()) {
      toast.error("Please write a proposal")
      return
    }

    const applicationData: any = {
      service_id: selectedServiceId,
      proposal: proposal.trim(),
    }

    if (proposedPrice) {
      applicationData.proposedPrice = Number(proposedPrice)
    }

    if (deliveryTime) {
      applicationData.deliveryTime = Number(deliveryTime)
    }

    if (portfolioBase64) {
      applicationData.portfolio = portfolioBase64
    }

    applyForService(applicationData, {
      onSuccess: () => {
        toast.success("Application submitted successfully!")
        closeApplicationModal()
      },
      onError: (error: any) => {
        const message =
          error?.response?.data?.message || "Failed to submit application"
        toast.error(message)
      },
    })
  }

  const handleOrder = (serviceId: string) => {
    createOrder(
      { service_id: serviceId },
      {
        onSuccess: () => {
          alert("Order created successfully! Check your orders page.")
          navigate("/client/dashboard")
        },
      }
    )
  }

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
            Showing{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              {filteredServices.length}
            </span>{" "}
            services
          </p>
        </div>

        {/* Services Grid */}
        {servicesLoading ? (
          <div className="bg-white dark:bg-slate-900 rounded-xl p-12 border border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              Loading services...
            </p>
          </div>
        ) : filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service._id}
                className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
              >
                {/* Service Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform duration-300">
                  🎯
                </div>

                {/* Service Info */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Category Badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium mb-3 w-fit">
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
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {typeof service.user_id === "string"
                        ? service.user_id.slice(0, 10)
                        : service.user_id?.name ||
                          service.user_id?._id?.slice(0, 10) ||
                          "Freelancer"}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {service.rating || "4.5"}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-500">
                      ({service.reviewCount || 0} reviews)
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
                    {service.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800 mt-auto">
                    <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span>{service.deliveryTime || "3 days"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                      <span className="text-xl font-bold text-slate-900 dark:text-white">
                        {service.price?.toFixed(0)}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <Button
                      onClick={() => openApplicationModal(service._id)}
                      disabled={isApplying}
                      variant="outline"
                      className="flex-1 border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                    >
                      Apply
                    </Button>
                    <Button
                      onClick={() => handleOrder(service._id)}
                      disabled={isCreatingOrder}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isCreatingOrder ? "..." : "Order"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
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

        {/* Application Modal */}
        {showApplicationModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-slate-800">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Apply for Service
                </h2>
                <button
                  onClick={closeApplicationModal}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Proposal */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Proposal <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={proposal}
                    onChange={(e) => setProposal(e.target.value)}
                    placeholder="Describe why you're the best fit for this project and how you plan to deliver..."
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                    rows={6}
                    maxLength={2000}
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {proposal.length}/2000 characters
                  </p>
                </div>

                {/* Proposed Price */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Proposed Price (Optional)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="number"
                      value={proposedPrice}
                      onChange={(e) => setProposedPrice(e.target.value)}
                      placeholder="Enter your price"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      min="0"
                    />
                  </div>
                </div>

                {/* Delivery Time */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Delivery Time (Days, Optional)
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      type="number"
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      placeholder="Number of days"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      min="1"
                    />
                  </div>
                </div>

                {/* Portfolio Upload */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Portfolio/Samples (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="portfolio-upload"
                      accept=".pdf,.doc,.docx,.zip"
                      onChange={handlePortfolioChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="portfolio-upload"
                      className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg hover:border-purple-500 dark:hover:border-purple-500 cursor-pointer transition-colors"
                    >
                      {portfolioFile ? (
                        <>
                          <FileText className="w-5 h-5 text-purple-500" />
                          <span className="text-slate-900 dark:text-white font-medium">
                            {portfolioFile.name}
                          </span>
                          <span className="text-sm text-slate-500">
                            ({(portfolioFile.size / 1024).toFixed(1)} KB)
                          </span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-slate-400" />
                          <span className="text-slate-600 dark:text-slate-400">
                            Click to upload portfolio (PDF, DOC, ZIP, max 5MB)
                          </span>
                        </>
                      )}
                    </label>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-800">
                <Button
                  variant="outline"
                  onClick={closeApplicationModal}
                  disabled={isApplying}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleApply}
                  disabled={isApplying || !proposal.trim()}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  {isApplying ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
