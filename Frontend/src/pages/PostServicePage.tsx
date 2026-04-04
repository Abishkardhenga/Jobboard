import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/ui/dashboard-layout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Save, DollarSign, Clock } from "lucide-react"
import { useCreateService } from "@/hooks/useServicesApi"

export function PostServicePage() {
  const navigate = useNavigate()
  const { mutate: createService, isPending } = useCreateService()
  const [formData, setFormData] = useState({
    title: "",
    category: "web-development",
    description: "",
    price: "",
    deliveryTime: "1",
    tags: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.title.trim()) newErrors.title = "Service title is required"
    if (!formData.category) newErrors.category = "Category is required"
    if (!formData.description.trim() || formData.description.trim().length < 30)
      newErrors.description = "Description must be at least 30 characters"
    if (!formData.price || parseFloat(formData.price) <= 0)
      newErrors.price = "Valid price is required"
    if (!formData.deliveryTime || parseInt(formData.deliveryTime) <= 0)
      newErrors.deliveryTime = "Delivery time must be at least 1 day"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const payload = {
      title: formData.title,
      category: formData.category as any,
      description: formData.description,
      price: parseFloat(formData.price),
      deliveryTime: parseInt(formData.deliveryTime),
      tags: formData.tags
        ? formData.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : undefined,
    }

    console.log("Submitting service payload:", payload)

    createService(payload, {
      onSuccess: () => {
        navigate("/freelancer/dashboard")
      },
    })
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <DashboardLayout title="Create New Service" role="Freelancer">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/freelancer/dashboard")}
            className="mb-4 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Create a New Service
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Share your skills and start earning by offering your services
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Title */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Service Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="I will create a professional website design"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {errors.title && (
              <p className="text-xs text-red-500 mt-1">{errors.title}</p>
            )}
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
              Be specific and describe what you'll deliver
            </p>
          </div>

          {/* Category */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="web-development">Web Development</option>
              <option value="mobile-development">Mobile Development</option>
              <option value="design">Design & Graphics</option>
              <option value="writing">Writing & Translation</option>
              <option value="marketing">Digital Marketing</option>
              <option value="video">Video & Animation</option>
              <option value="music">Music & Audio</option>
              <option value="business">Business Consulting</option>
            </select>
            {errors.category && (
              <p className="text-xs text-red-500 mt-1">{errors.category}</p>
            )}
          </div>

          {/* Description */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your service in detail. What will you deliver? What makes your service unique?"
              rows={8}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
            {errors.description && (
              <p className="text-xs text-red-500 mt-1">{errors.description}</p>
            )}
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
              Minimum 30 characters
            </p>
          </div>

          {/* Pricing & Delivery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Price */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                <DollarSign className="w-4 h-4 inline mr-1" />
                Price (USD) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="50"
                min="1"
                step="0.01"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {errors.price && (
                <p className="text-xs text-red-500 mt-1">{errors.price}</p>
              )}
            </div>

            {/* Delivery Time */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                <Clock className="w-4 h-4 inline mr-1" />
                Delivery Time (days) *
              </label>
              <input
                type="number"
                name="deliveryTime"
                value={formData.deliveryTime}
                onChange={handleChange}
                min="1"
                max="365"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {errors.deliveryTime && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.deliveryTime}
                </p>
              )}
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800">
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="react, javascript, web development (comma separated)"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
              Separate tags with commas for better discoverability
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/freelancer/dashboard")}
              className="flex-1"
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              disabled={isPending}
            >
              <Save className="w-4 h-4 mr-2" />
              {isPending ? "Publishing..." : "Publish Service"}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
