import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import DataTable from '../../components/ui/DataTable'

const revenueData = [
  { month: 'Jan', revenue: 12.5, commission: 2.3, deals: 18 },
  { month: 'Feb', revenue: 14.8, commission: 2.7, deals: 21 },
  { month: 'Mar', revenue: 16.2, commission: 3.1, deals: 24 },
  { month: 'Apr', revenue: 18.4, commission: 3.5, deals: 28 },
  { month: 'May', revenue: 20.1, commission: 3.8, deals: 31 },
  { month: 'Jun', revenue: 22.3, commission: 4.2, deals: 35 },
]

const revenueBreakdown = [
  { name: 'Commission (15%)', value: 2.3, color: '#4A3A5C' },
  { name: 'Membership', value: 1.2, color: '#3b82f6' },
]

const transactions = [
  { id: 'TXN-001', type: 'Commission', amount: 125000, date: '2024-06-15', status: 'Completed' },
  { id: 'TXN-002', type: 'Membership', amount: 4999, date: '2024-06-14', status: 'Completed' },
  { id: 'TXN-003', type: 'Commission', amount: 98500, date: '2024-06-13', status: 'Completed' },
  { id: 'TXN-004', type: 'Membership', amount: 2999, date: '2024-06-12', status: 'Completed' },
  { id: 'TXN-005', type: 'Commission', amount: 145000, date: '2024-06-11', status: 'Completed' },
]

export default function RevenueTrackerPage() {
  const totalRevenue = revenueData[revenueData.length - 1].revenue
  const totalCommission = revenueData.reduce((sum, d) => sum + d.commission, 0)
  const totalDeals = revenueData.reduce((sum, d) => sum + d.deals, 0)

  const columns = [
    { key: 'id', label: 'Transaction ID', sortable: true, render: (row) => <span className="font-mono text-[#4A3A5C]">{row.id}</span> },
    { key: 'type', label: 'Type', sortable: true, render: (row) => <span className="text-[#1A1A1A]">{row.type}</span> },
    { key: 'amount', label: 'Amount', sortable: true, render: (row) => <span className="text-[#4A3A5C] font-bold">NPR {row.amount.toLocaleString()}</span> },
    { key: 'date', label: 'Date', sortable: true, render: (row) => <span className="text-[#1A1A1A]">{row.date}</span> },
    { key: 'status', label: 'Status', sortable: true, render: (row) => (
      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium border bg-purple-100 text-[#4A3A5C] border-purple-300">
        {row.status}
      </span>
    )},
  ]

  const handleSearch = (data, term) => {
    return data.filter(item =>
      item.id.toLowerCase().includes(term.toLowerCase()) ||
      item.type.toLowerCase().includes(term.toLowerCase())
    )
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Revenue Tracker</h1>
        <p className="text-[#666666]">Financial performance and transaction history</p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Revenue (YTD)', value: `NPR ${(totalRevenue * 10).toFixed(1)}L`, color: 'purple' },
          { label: 'Total Commission', value: `NPR ${(totalCommission * 10).toFixed(1)}L`, color: 'blue' },
          { label: 'Total Deals', value: totalDeals, color: 'purple' },
        ].map((metric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-gradient-to-br from-[#F3F1F7] to-[#F3F1F7] border border-[#E5E5E5] rounded-xl p-6`}
          >
            <p className="text-[#666666] text-sm mb-2">{metric.label}</p>
            <p className={`text-3xl font-bold text-[#4A3A5C]`}>{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(229, 229, 229, 0.5)" />
              <XAxis stroke="#1A1A1A" />
              <YAxis stroke="#1A1A1A" />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#4A3A5C" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue Breakdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={revenueBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                {revenueBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2 text-sm">
            {revenueBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                  <span className="text-[#666666]">{item.name}</span>
                </div>
                <span className="text-[#1A1A1A] font-bold">NPR {(item.value * 10).toFixed(1)}L</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Transactions Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
      >
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Recent Transactions</h3>
        <DataTable
          columns={columns}
          data={transactions}
          onSearch={handleSearch}
          searchPlaceholder="Search transactions..."
          pageSize={5}
        />
      </motion.div>
    </div>
  )
}
