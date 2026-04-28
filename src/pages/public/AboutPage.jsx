import { motion } from 'framer-motion'
import { Users, Target, Heart, Zap, Shield, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  const values = [
    { icon: Zap, title: 'Speed', description: 'Lightning-fast sourcing and fulfillment' },
    { icon: Shield, title: 'Confidentiality', description: 'Zero identity exposure, seller & buyer codes only' },
    { icon: Heart, title: 'Reliability', description: 'Vetted sellers and quality-controlled inventory' },
    { icon: Globe, title: 'Nepal-Focused', description: 'Built for local industrial enterprises' },
    { icon: Users, title: 'Community', description: 'Network of 247+ trusted members' },
    { icon: Target, title: 'Precision', description: 'Smart matching and admin-backed deals' },
  ]

  const team = [
    { name: 'Rohit Karmakar', role: 'Founder & CEO', bio: 'Former procurement head at Nepal Steel Industries' },
    { name: 'ABC', role: 'COO', bio: '10+ years in B2B logistics and supply chain' },
    { name: 'XYZ', role: 'CTO', bio: 'Built e-commerce platforms for 3 Fortune 500 companies' },
  ]

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <h1 className="text-5xl font-bold text-[#1A1A1A] mb-6">About WareX</h1>
        <p className="text-xl text-[#333333] max-w-3xl mx-auto">
          We're revolutionizing how industrial all parts are sourced in Nepal through speed, confidentiality, and trust.
        </p>
      </motion.div>

      {/* Mission */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <div className="bg-gradient-to-br from-[#F3F1F7] to-[#F8F8FA] border border-[#4A3A5C]/20 rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-[#4A3A5C] mb-4">Our Mission</h2>
        </div>
        <div className="space-y-4">
          <p className="text-lg text-[#333333]">
            To become Nepal's most trusted platform for industrial all parts sourcing—where confidentiality, speed, and quality are guaranteed.
          </p>
          <p className="text-[#333333]">
            We believe that every industrial enterprise deserves access to reliable, vetted suppliers without compromising their competitive advantage or revealing their operational needs.
          </p>
        </div>
      </motion.section>

      {/* Values */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-12 text-center">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, idx) => {
            const Icon = value.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white border border-[#E5E5E5] rounded-xl p-6 text-center hover:border-[#4A3A5C]/30 transition"
              >
                <Icon className="w-12 h-12 text-[#4A3A5C] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{value.title}</h3>
                <p className="text-[#333333] text-sm">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* Timeline */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-12 text-center">Our Journey</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {[
            { year: '2026', title: 'Founded', description: 'WareX launched as a pilot platform in Kathmandu' },
            { year: '2026 Q1', title: 'Growth', description: '100+ members onboarded across Nepal' },
            { year: '2026 Q2', title: 'Scale', description: '1,200+ parts listed, NPR 18.4L monthly deals' },
          ].map((milestone, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-6"
            >
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-[#4A3A5C] rounded-full flex items-center justify-center text-white font-bold">
                  {idx + 1}
                </div>
                {idx < 2 && <div className="w-1 h-20 bg-gradient-to-b from-[#4A3A5C] to-transparent mt-2" />}
              </div>
              <div className="bg-white border border-[#E5E5E5] rounded-lg p-6 flex-1">
                <p className="text-[#4A3A5C] font-mono font-bold">{milestone.year}</p>
                <p className="text-lg font-bold text-[#1A1A1A] mt-1">{milestone.title}</p>
                <p className="text-[#333333] mt-2">{milestone.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Team */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-12 text-center">Our Leadership</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#F8F8FA] border border-[#E5E5E5] rounded-xl p-6 text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#4A3A5C] to-[#574B66] rounded-full mx-auto mb-4" />
              <h3 className="text-lg font-bold text-[#1A1A1A]">{member.name}</h3>
              <p className="text-[#4A3A5C] font-semibold text-sm mt-1">{member.role}</p>
              <p className="text-[#333333] text-sm mt-3">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#4A3A5C]/10 to-[#574B66]/10 border border-[#4A3A5C]/20 rounded-2xl p-12 text-center"
      >
        <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Ready to Join?</h2>
        <p className="text-[#333333] mb-8 max-w-2xl mx-auto">
          Whether you're sourcing rare parts or listing your inventory, WareX is your trusted platform.
        </p>
        <Link
          to="/register"
          className="inline-block bg-[#4A3A5C] hover:bg-[#574B66] text-white px-8 py-3 rounded-lg font-semibold transition"
        >
          Get Started Now
        </Link>
      </motion.section>
    </div>
  )
}
