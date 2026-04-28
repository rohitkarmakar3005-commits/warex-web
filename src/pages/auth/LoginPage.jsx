import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Eye, EyeOff, Shield, ArrowRight, Lock, FileText } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

// Demo accounts for testing (connected to backend API)
const DEMO_HINTS = [
  { label: 'Buyer Account', username: 'VAT-2081-123456', password: '123456', color: 'blue', company: 'Future Techniques Pvt Ltd' },
  { label: 'Seller Account', username: 'VAT-2081-654321', password: '123456', color: 'emerald', company: 'Himal Parts & Components' },
  { label: 'Reviewer Account', username: 'VAT-2081-888888', password: '123456', color: 'amber', company: 'WareX Support Team' },
]

// Admin credentials
const ADMIN_CREDENTIALS = {
  label: 'Admin Access',
  username: 'admin@warexhub.com',
  password: 'admin@123!',
  color: 'red',
  company: 'WareX Platform Admin',
}

export default function LoginPage() {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm()
  const { login } = useAuthStore()
  const navigate = useNavigate()
  const [showPass, setShowPass] = useState(false)

  const onSubmit = async (data) => {
    const result = await login(data.username, data.password)
    if (result.success) {
      toast.success(`Welcome back, ${result.user.full_name || result.user.name}!`)
      // Role-based redirect
      if (result.user.role === 'admin' || result.user.role === 'reviewer') {
        navigate('/admin')
      } else {
        navigate('/dashboard')
      }
    } else {
      toast.error(result.error || 'Login failed')
    }
  }

  const fillDemo = (hint) => {
    setValue('username', hint.username)
    setValue('password', hint.password)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-white via-[#F3F1F7] to-white p-12 relative overflow-hidden">
        <div className="absolute inset-0 noise-bg" />
        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4A3A5C]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl" />

        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#4A3A5C] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">W</span>
            </div>
            <span className="text-2xl font-bold text-[#1A1A1A]">WareX</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-[#1A1A1A] leading-tight">
              Industrial All parts.<br />
              <span className="gradient-text">Sourced Confidentially.</span>
            </h1>
            <p className="text-[#333333] mt-4 text-lg leading-relaxed">
              Nepal's most trusted B2B platform for industrial all parts. Admin-verified. Buyer-anonymous.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Active Members', value: '247' },
              { label: 'Parts Listed', value: '1,240+' },
              { label: 'Monthly Deals', value: 'NPR 18.4L' },
              { label: 'Approval Rate', value: '94%' },
            ].map(stat => (
              <div key={stat.label} className="glass-card p-4 border border-[#E5E5E5] shadow-sm">
                <p className="text-2xl font-bold text-[#1A1A1A]">{stat.value}</p>
                <p className="text-[#333333] text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-[#333333] text-sm">
          <Shield className="w-4 h-4 text-[#4A3A5C]" />
          <span>Zero identity exposure. All transactions via anonymous codes.</span>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#4A3A5C] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">W</span>
            </div>
            <span className="text-xl font-bold text-[#1A1A1A]">WareX</span>
          </div>

          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-1">Sign In</h2>
          <p className="text-[#333333] mb-8">Access your WareX member dashboard</p>

          {/* Demo Hints */}
          <div className="mb-6 space-y-3">
            {/* Member Demo Accounts */}
            <div className="p-4 rounded-xl bg-[#F8F8FA] border border-[#E5E5E5]">
              <p className="text-xs text-[#333333] mb-3 font-medium uppercase tracking-wider">Demo Member Accounts</p>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_HINTS.map(hint => (
                  <button
                    key={hint.label}
                    type="button"
                    onClick={() => fillDemo(hint)}
                    className={`text-left px-3 py-2 rounded-lg border transition-all text-xs
                      ${hint.color === 'emerald' ? 'border-[#4A3A5C]/30 bg-[#F3F1F7] hover:bg-[#E8DDF5] text-[#4A3A5C]' :
                      hint.color === 'blue' ? 'border-[#4A3A5C]/30 bg-[#F3F1F7] hover:bg-[#E8DDF5] text-[#4A3A5C]' :
                      'border-[#4A3A5C]/30 bg-[#F3F1F7] hover:bg-[#E8DDF5] text-[#4A3A5C]'}`}
                  >
                    <span className="font-bold block">{hint.label}</span>
                    <span className="opacity-70 text-xs block">{hint.company}</span>
                    <span className="opacity-60 code-text text-xs truncate block">{hint.username}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Admin Access */}
            <div className="p-4 rounded-xl bg-[#F3F1F7] border border-[#E5E5E5]">
              <p className="text-xs text-[#4A3A5C] mb-3 font-medium uppercase tracking-wider">⚙️ Admin Access</p>
              <button
                type="button"
                onClick={() => fillDemo(ADMIN_CREDENTIALS)}
                className="w-full text-left px-3 py-2 rounded-lg border border-[#E5E5E5] bg-[#F3F1F7] hover:bg-[#E8E3F0] text-[#4A3A5C] transition-all text-xs"
              >
                <span className="font-bold block">{ADMIN_CREDENTIALS.label}</span>
                <span className="opacity-70 text-xs block">{ADMIN_CREDENTIALS.company}</span>
                <span className="opacity-60 code-text text-xs">{ADMIN_CREDENTIALS.username}</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="input-label">Username / Email / VAT Number</label>
              <p className="text-[#333333] text-xs mb-2">Enter your VAT number, email, or username</p>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
                <input
                  {...register('username', { required: 'Username or VAT required' })}
                  type="text"
                  placeholder="e.g. VAT-2081-123456 or admin@warex.com.np"
                  className="input-field pl-10"
                  autoComplete="off"
                />
              </div>
              {errors.username && <p className="text-[#4A3A5C] text-xs mt-1">{errors.username.message}</p>}
            </div>

            <div>
              <label className="input-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  {...register('password', { required: 'Password is required' })}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-[#4A3A5C] text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full justify-center py-3 text-base"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="text-center text-[#333333] text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#4A3A5C] hover:text-[#574B66] font-semibold">Request Access</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
