import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppStore } from '../../store/appStore'

export default function QuoteModal({ isOpen, onClose, listing, user, isAuthenticated }) {
  const { addLead, calculateBuyerVisibleRange } = useAppStore()
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    company: user?.company || '',
    email: user?.email || '',
    phone: user?.phone || '',
    quantity: '',
    targetPrice: '',
    notes: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate required fields
    if (!formData.name.trim() || !formData.company.trim() || !formData.email.trim() || !formData.phone.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(r => setTimeout(r, 1000))

    // Add to leads/inquiries
    const newInquiry = {
      id: `INQ-${Date.now()}`,
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      listingId: listing.id,
      listingName: listing.name,
      quantity: formData.quantity || 'Not specified',
      targetPrice: formData.targetPrice || 'Not specified',
      notes: formData.notes,
      timestamp: new Date().toLocaleString(),
      status: 'new',
    }

    addLead(newInquiry)
    setIsSubmitting(false)
    setIsSuccess(true)

    toast.success('Quote request submitted successfully!')

    // Auto-close after 3 seconds
    setTimeout(() => {
      onClose()
      setIsSuccess(false)
      setFormData({
        name: user?.name || '',
        company: user?.company || '',
        email: user?.email || '',
        phone: user?.phone || '',
        quantity: '',
        targetPrice: '',
        notes: ''
      })
    }, 3000)
  }

  if (!isOpen || !listing) return null

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center"
      />

      {/* Modal - Properly Centered */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
      >
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto pointer-events-auto">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-[#E5E5E5] bg-white">
          <div>
            <h2 className="text-xl font-bold text-[#1A1A1A]">{isAuthenticated ? 'Get Quote' : 'Interested in this listing?'}</h2>
            <p className="text-sm text-[#666666] mt-1">{listing.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-[#999999] hover:text-[#1A1A1A] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Listing Info */}
            <div className="bg-[#F3F1F7] border border-[#E5E5E5] rounded-lg p-3 mb-4">
              <p className="text-xs text-[#666666]">Item: <span className="font-medium text-[#1A1A1A]">{listing.name}</span></p>
              {(() => {
                const range = calculateBuyerVisibleRange(listing.bidPrice)
                return (
                  <p className="text-xs text-[#666666] mt-1">
                    Expected Price Range: <span className="font-bold text-[#4A3A5C]">
                      NPR {range.min?.toLocaleString()} – {range.max?.toLocaleString()}
                    </span>
                  </p>
                )
              })()}
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent"
                required
              />
            </div>

            {/* Company */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                Company <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Your company name"
                className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+977-98XXXXXXXX"
                className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent"
                required
              />
            </div>

            {/* Quantity - Only for authenticated */}
            {isAuthenticated && (
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                  Quantity / Requirement
                </label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g., 5 units, 10 pieces"
                  className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent"
                />
              </div>
            )}

            {/* Target Price - Only for authenticated */}
            {isAuthenticated && (
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                  Target Price (optional)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999] text-sm">NPR</span>
                  <input
                    type="number"
                    name="targetPrice"
                    value={formData.targetPrice}
                    onChange={handleChange}
                    placeholder="Your target price"
                    className="w-full pl-10 pr-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {/* Notes - Only for authenticated */}
            {isAuthenticated && (
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-1">
                  Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any specific requirements or questions?"
                  rows="3"
                  className="w-full px-3 py-2 border border-[#E5E5E5] rounded-lg text-sm placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C] focus:border-transparent resize-none"
                />
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#4A3A5C] hover:bg-[#574B66] disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {isAuthenticated ? 'Submitting Quote...' : 'Sending...'}
                </>
              ) : (
                isAuthenticated ? 'Submit Quote Request' : 'Send My Interest'
              )}
            </button>

            <p className="text-xs text-[#999999] text-center">
              We'll review your request and contact you within 24 hours
            </p>
          </form>
        ) : (
          <div className="p-6 text-center py-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#4A3A5C]/10 border border-[#4A3A5C]/30 mb-4"
            >
              <CheckCircle className="w-8 h-8 text-[#4A3A5C]" />
            </motion.div>
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">Quote Request Submitted</h3>
            <p className="text-sm text-[#666666]">
              Your inquiry has been received. Our team will review and contact you shortly.
            </p>
          </div>
        )}
        </div>
      </motion.div>
    </>
  )
}
