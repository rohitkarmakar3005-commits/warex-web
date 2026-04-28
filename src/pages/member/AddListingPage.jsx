import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppStore } from '../../store/appStore'
import { FormField, TextInput, TextArea, Select, Button } from '../../components/ui/FormComponents'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { CheckCircle2, Upload } from 'lucide-react'
import { CATEGORIES, CONDITIONS, APPLICATION_TYPES } from '../../data/mockData'

export default function AddListingPage() {
  const { addListing, addNotification } = useAppStore()
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [listingId, setListingId] = useState(null)
  const [images, setImages] = useState([])

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      await new Promise(r => setTimeout(r, 1500)) // Simulate API call
      
      const id = addListing({
        name: data.itemName,
        description: data.description,
        make: data.make,
        oem: data.oem,
        condition: data.condition,
        year: parseInt(data.year),
        bidPrice: parseInt(data.bidPrice),
        category: data.category,
        application: data.application || [],
        eta: data.eta || '3–5 Days',
      })

      setListingId(id)
      addNotification({
        type: 'success',
        title: 'Listing Submitted',
        message: `Item ${id} submitted for review. Approval usually takes 24-48 hours.`,
      })

      reset()
      setImages([])
      setSubmitted(true)
      
      setTimeout(() => setSubmitted(false), 4000)
    } catch (error) {
      toast.error('Failed to add listing')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <motion.div
          animate={{ scale: [0.5, 1.1, 1] }}
          transition={{ duration: 0.5 }}
        >
          <CheckCircle2 className="w-16 h-16 text-[#4A3A5C] mx-auto mb-4" />
        </motion.div>
        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Item Submitted for Review!</h2>
        <p className="text-[#666666] mb-2">Your item <span className="text-[#4A3A5C] font-mono font-bold">{listingId}</span> has been submitted</p>
        <p className="text-[#999999] text-sm max-w-md">
          Our admin team is reviewing your listing for compliance and accuracy. This usually takes 24-48 hours. You'll be notified when it goes live.
        </p>
      </motion.div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Add New Listing</h1>
        <p className="text-[#666666]">List your spare parts inventory</p>
      </motion.div>

      <div className="bg-white border border-[#E5E5E5] rounded-xl p-8 hover:shadow-md transition">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Item Information */}
          <div>
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Item Information</h3>
            <div className="space-y-6">
              <FormField label="Item Name" required error={errors.itemName?.message}>
                <TextInput
                  placeholder="e.g., Deep Groove Ball Bearing"
                  {...register('itemName', { required: 'Item name is required' })}
                />
              </FormField>

              <FormField label="Description" required error={errors.description?.message}>
                <TextArea
                  placeholder="Detailed description including specifications, condition, and any defects or repairs..."
                  rows={4}
                  {...register('description', { required: 'Description is required' })}
                />
              </FormField>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Make/Brand" required error={errors.make?.message}>
                  <TextInput
                    placeholder="e.g., SKF, Siemens, ABB"
                    {...register('make', { required: 'Make/Brand is required' })}
                  />
                </FormField>

                <FormField label="OEM Part Number" required error={errors.oem?.message}>
                  <TextInput
                    placeholder="e.g., SKF-6205-2RS1"
                    {...register('oem', { required: 'OEM number is required' })}
                  />
                </FormField>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Specifications</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField label="Category" required error={errors.category?.message}>
                  <Select
                    options={CATEGORIES.map(c => ({ value: c, label: c }))}
                    {...register('category', { required: 'Category is required' })}
                  />
                </FormField>

                <FormField label="Condition" required error={errors.condition?.message}>
                  <Select
                    options={CONDITIONS.map(c => ({ value: c, label: c }))}
                    {...register('condition', { required: 'Condition is required' })}
                  />
                </FormField>

                <FormField label="Year of Manufacture" required error={errors.year?.message}>
                  <TextInput
                    type="number"
                    placeholder="2024"
                    {...register('year', { required: 'Year is required' })}
                  />
                </FormField>
              </div>

              <FormField label="Application Tags" required>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-[#F9F9FB] rounded-lg border border-[#E5E5E5]">
                  {APPLICATION_TYPES.map(app => (
                    <label key={app} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        value={app}
                        {...register('application')}
                        className="w-4 h-4 accent-[#4A3A5C] rounded"
                      />
                      <span className="text-xs text-[#333333]">{app}</span>
                    </label>
                  ))}
                </div>
              </FormField>
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Pricing & ETA</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Bid Price (NPR)" required error={errors.bidPrice?.message}>
                  <TextInput
                    type="number"
                    placeholder="Enter price in NPR"
                    {...register('bidPrice', { required: 'Price is required' })}
                  />
                </FormField>

                <FormField label="Estimated ETA">
                  <Select
                    options={[
                      { value: 'Same Day', label: 'Same Day' },
                      { value: '24 Hours', label: '24 Hours' },
                      { value: '48 Hours', label: '48 Hours' },
                      { value: '3–5 Days', label: '3–5 Days' },
                    ]}
                    {...register('eta')}
                  />
                </FormField>
              </div>

            </div>
          </div>

          {/* Images */}
          <div>
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Images</h3>
            <div className="border-2 border-dashed border-[#E5E5E5] rounded-lg p-8 text-center hover:border-[#4A3A5C] transition cursor-pointer bg-[#F9F9FB]">
              <Upload className="w-8 h-8 text-[#999999] mx-auto mb-2" />
              <p className="text-[#666666] mb-1">Drag images here or click to browse</p>
              <p className="text-xs text-[#999999]">PNG, JPG up to 5MB each</p>
              <input type="file" accept="image/*" multiple className="hidden" />
            </div>
          </div>

          {/* Remarks */}
          <div>
            <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Additional Information</h3>
            <FormField label="Remarks (Optional)">
              <TextArea
                placeholder="Any additional notes, warranty information, shipping details..."
                rows={3}
                {...register('remarks')}
              />
            </FormField>
          </div>

          {/* Compliance */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
            <p className="text-sm text-[#666666]">
              <span className="font-medium text-amber-600">Note:</span> Your listing will be reviewed by our admin team within 24-48 hours. Ensure all information is accurate and complete to avoid rejection.
            </p>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            type="submit"
          >
            Submit for Review
          </Button>
        </form>
      </div>
    </div>
  )
}
