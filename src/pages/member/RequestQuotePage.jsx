import { useState } from 'react'
import { useAppStore } from '../../store/appStore'
import { useAuthStore } from '../../store/authStore'
import { FormField, TextInput, TextArea, Select, Button } from '../../components/ui/FormComponents'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function RequestQuotePage() {
  const { addRequest, addNotification } = useAppStore()
  const { user } = useAuthStore()
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [requestId, setRequestId] = useState(null)

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      await new Promise(r => setTimeout(r, 1000)) // Simulate API call
      
      const id = addRequest({
        description: data.description,
        urgency: data.urgency,
        preferredEta: data.preferredEta,
        quantity: data.quantity || 1,
      })

      setRequestId(id)
      addNotification({
        type: 'info',
        title: 'Request Created',
        message: `Your request ${id} has been submitted for review.`,
        icon: 'info',
      })

      reset()
      setSubmitted(true)
      
      setTimeout(() => setSubmitted(false), 3000)
    } catch (error) {
      toast.error('Failed to submit request')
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
        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Request Submitted!</h2>
        <p className="text-[#666666] mb-6">Your request <span className="text-[#4A3A5C] font-mono font-bold">{requestId}</span> is now in our system.</p>
        <p className="text-[#999999] text-sm max-w-md">
          Our sellers are reviewing your request and will send you quotes within 24 hours. You'll be notified via email and in your dashboard.
        </p>
      </motion.div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Request Quote</h1>
        <p className="text-[#666666]">Tell us what spare parts you're looking for</p>
      </div>

      <div className="bg-white border border-[#E5E5E5] rounded-xl p-8 hover:shadow-md transition">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FormField label="What are you looking for?" required error={errors.description?.message}>
            <TextArea
              placeholder="Describe the item, part number, specifications, quantity needed, and any other relevant details..."
              rows={5}
              {...register('description', {
                required: 'Please describe what you are looking for'
              })}
            />
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Urgency Level" required error={errors.urgency?.message}>
              <Select
                options={[
                  { value: 'Normal', label: 'Normal' },
                  { value: 'High', label: 'High' },
                  { value: 'Urgent', label: 'Urgent' },
                ]}
                {...register('urgency', { required: 'Please select urgency' })}
              />
            </FormField>

            <FormField label="Preferred ETA" required error={errors.preferredEta?.message}>
              <Select
                options={[
                  { value: 'Same Day', label: 'Same Day' },
                  { value: '24 Hours', label: '24 Hours' },
                  { value: '48 Hours', label: '48 Hours' },
                  { value: '3–5 Days', label: '3–5 Days' },
                ]}
                {...register('preferredEta', { required: 'Please select ETA' })}
              />
            </FormField>
          </div>

          <FormField label="Quantity" error={errors.quantity?.message}>
            <TextInput
              type="number"
              placeholder="Quantity needed"
              {...register('quantity', {
                min: { value: 1, message: 'Quantity must be at least 1' }
              })}
            />
          </FormField>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 text-sm text-[#666666]">
            <p className="font-medium text-blue-600 mb-1">Privacy Note</p>
            <p>Your identity remains completely confidential. Sellers will only see your buyer code (<span className="font-mono">{user?.code}</span>) and request details.</p>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            type="submit"
          >
            Submit Request
          </Button>
        </form>
      </div>
    </div>
  )
}
