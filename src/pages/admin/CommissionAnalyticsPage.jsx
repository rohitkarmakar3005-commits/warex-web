import { motion } from 'framer-motion'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import DataTable from '../../components/ui/DataTable'

const commissionByCategory = [
  { category: 'Bearings', commission: 45000, deals: 24 },
  { category: 'PLC Modules', commission: 38000, deals: 18 },
  { category: 'Electric Motors', commission: 32000, deals: 15 },
  { category: 'Pumps', commission: 28000, deals: 12 },
  { category: 'Gearboxes', commission: 22000, deals: 10 },
]

const commissionByDealType = [
  { name: 'Direct Sale', value: 95000, color: '#4A3A5C' },
  { name: 'Bulk Order', value: 52000, color: '#3b82f6' },
  { name: 'Consignment', value: 18000, color: '#f59e0b' },
]

const topSellers = [
  { id: 'SELL-001', code: 'WX-S-001', sales: 1250000, commission: 187500, deals: 24 },
  { id: 'SELL-002', code: 'WX-S-002', sales: 980000, commission: 147000, deals: 18 },
  { id: 'SELL-003', code: 'WX-S-003', sales: 765000, commission: 114750, deals: 15 },
  { id: 'SELL-004', code: 'WX-S-004', sales: 650000, commission: 97500, deals: 12 },
  { id: 'SELL-005', code: 'WX-S-005', sales: 520000, commission: 78000, deals: 10 },
]

export default function CommissionAnalyticsPage() {
  const totalCommission = commissionByCategory.reduce((sum, d) => sum + d.commission, 0)
  const totalDeals = commissionByCategory.reduce((sum, d) => sum + d.deals, 0)

  const columns = [
    { key: 'code', label: 'Seller Code', sortable: true, render: (row) => <span className="font-mono text-[#4A3A5C] font-bold">{row.code}</span> },
    { key: 'sales', label: 'Total Sales', sortable: true, render: (row) => <span className="text-[#1A1A1A]">NPR {row.sales.toLocaleString()}</span> },
    { key: 'commission', label: 'Commission', sortable: true, render: (row) => <span className="text-[#4A3A5C] font-bold">NPR {row.commission.toLocaleString()}</span> },
    { key: 'deals', label: 'Deals', sortable: true },
  ]

  const handleSearch = (data, term) => {
    return data.filter(item => item.code.toLowerCase().includes(term.toLowerCase()))
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Commission Analytics</h1>
        <p className="text-[#666666]">Performance metrics and seller rankings</p>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Commission', value: `NPR ${(totalCommission / 100000).toFixed(1)}L`, color: 'purple' },
          { label: 'Average Deal Value', value: `NPR ${(totalCommission / totalDeals / 1000).toFixed(0)}K`, color: 'blue' },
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
        {/* Commission by Category */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Commission by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={commissionByCategory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(229, 229, 229, 0.5)" />
              <XAxis stroke="#1A1A1A" />
              <YAxis stroke="#1A1A1A" />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }} />
              <Bar dataKey="commission" fill="#4A3A5C" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Deal Type Distribution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
        >
          <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Commission by Deal Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={commissionByDealType} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                {commissionByDealType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2 text-sm">
            {commissionByDealType.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                  <span className="text-[#666666]">{item.name}</span>
                </div>
                <span className="text-[#1A1A1A] font-bold">NPR {(item.value / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Sellers */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
      >
        <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Top 5 Sellers by Commission</h3>
        <DataTable
          columns={columns}
          data={topSellers}
          onSearch={handleSearch}
          searchPlaceholder="Search sellers..."
          pageSize={5}
        />
      </motion.div>
    </div>
  )
}
