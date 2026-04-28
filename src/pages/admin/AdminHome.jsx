import { BarChart3, Users, CheckCircle2, TrendingUp, Package, AlertCircle } from 'lucide-react'
import { useAppStore } from '../../store/appStore'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'
import { REVENUE_DATA, CATEGORY_COMMISSION } from '../../data/mockData'

export default function AdminHome() {
  const { inventory, requests, deals } = useAppStore()

  const latestRevenue = REVENUE_DATA[REVENUE_DATA.length - 1]

  const stats = [
    { label: 'Total Members', value: 247, icon: Users, color: 'emerald' },
    { label: 'Active Listings', value: inventory.filter(i => i.status === 'LIVE').length, icon: Package, color: 'blue' },
    { label: 'Pending Review', value: inventory.filter(i => i.status === 'PENDING REVIEW').length, icon: AlertCircle, color: 'amber' },
    { label: 'Revenue (Jan)', value: `NPR ${(latestRevenue.revenue / 100000).toFixed(1)}L`, icon: TrendingUp, color: 'green' },
    { label: 'Deals This Month', value: latestRevenue.deals, icon: BarChart3, color: 'purple' },
    { label: 'Commission (Jan)', value: `NPR ${(latestRevenue.commission / 1000).toFixed(0)}K`, icon: CheckCircle2, color: 'cyan' },
  ]

  const revenueTrendData = REVENUE_DATA.map(d => ({
    month: d.month,
    revenue: d.revenue / 100000,
    commission: d.commission / 10000
  }))

  const dealsData = REVENUE_DATA.map(d => ({
    month: d.month,
    deals: d.deals
  }))

  const colorMap = {
    emerald: 'from-[#4A3A5C]/10 to-[#574B66]/10 border-[#4A3A5C]/20',
    blue: 'from-blue-500/10 to-blue-600/10 border-blue-500/20',
    amber: 'from-amber-500/10 to-amber-600/10 border-amber-500/20',
    green: 'from-[#4A3A5C]/10 to-[#574B66]/10 border-[#4A3A5C]/20',
    purple: 'from-[#4A3A5C]/10 to-[#574B66]/10 border-[#4A3A5C]/20',
    cyan: 'from-blue-500/10 to-blue-600/10 border-blue-500/20',
  }

  const textMap = {
    emerald: 'text-[#4A3A5C]',
    blue: 'text-[#4A3A5C]',
    amber: 'text-[#4A3A5C]',
    green: 'text-[#4A3A5C]',
    purple: 'text-[#4A3A5C]',
    cyan: 'text-[#4A3A5C]',
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-1">Dashboard</h1>
        <p className="text-[#666666]">WareX Platform Overview</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-gradient-to-br ${colorMap[stat.color]} border rounded-xl p-6 hover:shadow-md transition`}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-6 h-6 ${textMap[stat.color]}`} />
              </div>
              <p className="text-[#666666] text-sm mb-1">{stat.label}</p>
              <p className={`text-3xl font-bold ${textMap[stat.color]}`}>{stat.value}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(200, 200, 200, 0.1)" />
              <XAxis dataKey="month" stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }}
                formatter={(value) => [`${value} Lakhs`, '']}
              />
              <Legend />
              <Line
                name="Revenue"
                type="monotone"
                dataKey="revenue"
                stroke="#4A3A5C"
                strokeWidth={2}
                dot={{ fill: '#4A3A5C' }}
                activeDot={{ r: 6 }}
              />
              <Line
                name="Commission"
                type="monotone"
                dataKey="commission"
                stroke="#574B66"
                strokeWidth={2}
                dot={{ fill: '#574B66' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Monthly Deals</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dealsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(200, 200, 200, 0.1)" />
              <XAxis dataKey="month" stroke="#999999" />
              <YAxis stroke="#999999" />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }} />
              <Bar dataKey="deals" fill="#4A3A5C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Commission by Category Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 hover:shadow-md transition"
      >
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Commission by Category</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            layout="vertical"
            data={CATEGORY_COMMISSION.sort((a, b) => b.commission - a.commission)}
            margin={{ left: 40 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(200, 200, 200, 0.1)" horizontal={false} />
            <XAxis type="number" stroke="#999999" />
            <YAxis dataKey="category" type="category" stroke="#999999" width={120} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }}
              formatter={(value) => [`NPR ${value.toLocaleString()}`, 'Commission']}
            />
            <Bar dataKey="commission" fill="#4A3A5C" radius={[0, 4, 4, 0]}>
              {CATEGORY_COMMISSION.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4A3A5C' : '#574B66'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 hover:shadow-md transition"
      >
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { time: '2 minutes ago', event: 'New listing submitted', item: 'SKF Bearing WX-1024', type: 'listing' },
            { time: '15 minutes ago', event: 'Buyer request created', item: 'REQ-2245', type: 'request' },
            { time: '1 hour ago', event: 'Quote accepted', item: 'Deal #DL-001', type: 'deal' },
            { time: '3 hours ago', event: 'Item approved', item: 'Siemens PLC WX-1004', type: 'approve' },
          ].map((activity, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-[#F9F9FB] rounded-lg border border-[#E5E5E5]">
              <div>
                <p className="text-[#1A1A1A] font-medium text-sm">{activity.event}</p>
                <p className="text-xs text-[#999999] mt-0.5">{activity.item}</p>
              </div>
              <span className="text-xs text-[#999999]">{activity.time}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
