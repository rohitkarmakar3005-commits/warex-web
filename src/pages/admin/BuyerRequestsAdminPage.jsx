import { useAppStore } from '../../store/appStore'
import DataTable from '../../components/ui/DataTable'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/FormComponents'

export default function BuyerRequestsAdminPage() {
  const { requests } = useAppStore()

  const statusColors = {
    'Pending': 'bg-[#F3F1F7] text-[#4A3A5C] border-[#E5E5E5]',
    'Matched': 'bg-[#F3F1F7] text-[#4A3A5C] border-[#E5E5E5]',
    'Quote Sent': 'bg-[#F3F1F7] text-[#4A3A5C] border-[#E5E5E5]',
    'Accepted': 'bg-[#F3F1F7] text-[#4A3A5C] border-[#E5E5E5]',
  }

  const columns = [
    { key: 'id', label: 'Request ID', sortable: true, render: (row) => <span className="font-mono text-[#4A3A5C] font-bold">{row.id}</span> },
    { key: 'description', label: 'Description', sortable: false, render: (row) => <span className="truncate max-w-xs text-[#1A1A1A]">{row.description}</span> },
    { key: 'buyerCode', label: 'Buyer Code', sortable: true, render: (row) => <span className="font-mono text-[#4A3A5C]">{row.buyerCode}</span> },
    { key: 'urgency', label: 'Urgency', sortable: true },
    { 
      key: 'status', 
      label: 'Status', 
      sortable: true,
      render: (row) => (
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${statusColors[row.status]}`}>
          {row.status}
        </span>
      )
    },
    { key: 'date', label: 'Submitted', sortable: true },
  ]

  const actions = (row) => [
    {
      label: 'Match Items',
      onClick: () => alert(`Matching items for ${row.id}`),
      className: 'bg-purple-100 hover:bg-purple-200 text-[#4A3A5C] border border-purple-300 px-3 py-1.5 text-xs font-medium rounded-lg transition',
    }
  ]

  const handleSearch = (data, term) => {
    return data.filter(item =>
      item.id.toLowerCase().includes(term.toLowerCase()) ||
      item.description.toLowerCase().includes(term.toLowerCase())
    )
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Buyer Requests</h1>
        <p className="text-[#666666]">All requests from buyers</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
      >
        <DataTable
          columns={columns}
          data={requests}
          actions={actions}
          onSearch={handleSearch}
          searchPlaceholder="Search requests..."
          pageSize={10}
        />
      </motion.div>
    </div>
  )
}
