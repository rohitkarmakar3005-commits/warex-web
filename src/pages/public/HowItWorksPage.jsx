import { motion } from 'framer-motion'
import { Shield, ClipboardList, CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const STEPS = [
  {
    num: '01',
    title: 'List Your Inventory',
    subtitle: 'Sellers submit verified parts',
    points: [
      'Fill in Item Name, OEM Number, Make, Condition, Year, Bid Price',
      'Upload images for review',
      'Your seller code (WX-S-XXX) is the only identifier visible',
      'Company name, location, contact — all kept private',
    ],
    icon: '📦',
    color: 'border-blue-500/40 bg-blue-500/5',
    badge: 'Seller Action',
    badgeColor: 'bg-blue-500/20 text-blue-400',
  },
  {
    num: '02',
    title: 'Admin Reviews & Approves',
    subtitle: 'WareX quality control team verifies',
    points: [
      'Every listing is manually inspected by the WareX team',
      'OEM numbers cross-referenced with manufacturer databases',
      'Condition claims verified, pricing checked against market rates',
      'Listings get LIVE status or sent back with correction codes (CR-01 to CR-08)',
    ],
    icon: '🔍',
    color: 'border-amber-500/40 bg-amber-500/5',
    badge: 'WareX Action',
    badgeColor: 'bg-amber-500/20 text-amber-400',
  },
  {
    num: '03',
    title: 'Buyer Requests → WareX Fulfills',
    subtitle: 'Anonymous matching & deal facilitation',
    points: [
      'Buyers search the catalogue — no seller identity visible anywhere',
      'Send a quote request with description and urgency level',
      'WareX matches requests to best-fit sellers using a scoring engine',
      'Deal facilitated entirely through WareX — zero direct contact',
    ],
    icon: '⚡',
    color: 'border-emerald-500/40 bg-emerald-500/5',
    badge: 'Buyer Action',
    badgeColor: 'bg-emerald-500/20 text-emerald-400',
  },
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen pt-20 pb-24">
      <div className="page-container">
        {/* Header */}
        <div className="text-center py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F1F7] border border-[#4A3A5C]/20 text-[#4A3A5C] text-sm font-semibold mb-6">
              <Shield className="w-4 h-4" /> Transparent & Confidential
            </span>
            <h1 className="text-5xl font-black text-[#1A1A1A] mb-4">How WareX Works</h1>
            <p className="text-[#333333] text-xl max-w-2xl mx-auto">A three-step process engineered for Nepal's industrial sector — combining speed, quality control, and absolute confidentiality.</p>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`glass-card p-8 md:p-12 border ${step.color}`}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-[#F3F1F7] border border-[#E5E5E5] flex items-center justify-center text-5xl">
                    {step.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="code-text text-[#4A3A5C] text-5xl font-black leading-none">{step.num}</span>
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${step.badgeColor} mb-1`}>{step.badge}</span>
                      <h2 className="text-2xl font-bold text-[#1A1A1A]">{step.title}</h2>
                      <p className="text-[#333333]">{step.subtitle}</p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {step.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#4A3A5C] shrink-0 mt-0.5" />
                        <span className="text-[#333333]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Confidentiality Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-16 glass-card p-10 text-center border-[#4A3A5C]/20"
        >
          <Shield className="w-12 h-12 text-[#4A3A5C] mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Confidentiality is Non-Negotiable</h3>
          <p className="text-[#333333] max-w-xl mx-auto mb-6">
            Buyers are identified only as WX-B-XXX codes. Sellers as WX-S-XXX codes. Requests as REQ-XXXX. No company names, phone numbers, or locations are ever shared between parties.
          </p>
          <Link to="/register" className="btn-primary inline-flex">
            Join WareX Today <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
