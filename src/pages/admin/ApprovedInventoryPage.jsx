import { useAppStore } from '../../store/appStore'
import DataTable from '../../components/ui/DataTable'
import { motion } from 'framer-motion'

export default function ApprovedInventoryPage() {
  const { inventory } = useAppStore()

  const approvedItems = inventory.filter(i => i.status === 'LIVE')

  const columns = [
    { key: 'id', label: 'Item ID', sortable: true, render: (row) => <span className="font-mono text-[#4A3A5C]">{row.id}</span> },
    { key: 'name', label: 'Item', sortable: true },
    { key: 'oem', label: 'OEM Number', sortable: true, render: (row) => <span className="font-mono">{row.oem}</span> },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'condition', label: 'Condition', sortable: true },
    { 
      key: 'bidPrice', 
      label: 'Actual Bid Price', 
      sortable: true, 
      render: (row) => <span className="text-[#4A3A5C] font-bold">NPR {row.bidPrice.toLocaleString()}</span> 
    },
    { key: 'sellerCode', label: 'Seller', sortable: true, render: (row) => <span className="font-mono text-[#4A3A5C]">{row.sellerCode}</span> },
    { key: 'approvedDate', label: 'Approved', sortable: true },
  ]

  const actions = (row) => [
    {
      label: 'View',
      onClick: () => alert(`Details for ${row.id}`),
      className: 'bg-gray-200 hover:bg-gray-300 text-[#1A1A1A] px-3 py-1.5 text-xs font-medium rounded-lg transition',
    }
  ]

  const handleSearch = (data, term) => {
    return data.filter(item =>
      item.id.toLowerCase().includes(term.toLowerCase()) ||
      item.name.toLowerCase().includes(term.toLowerCase()) ||
      item.oem.toLowerCase().includes(term.toLowerCase())
    )
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Approved Inventory</h1>
        <p className="text-[#666666]">All LIVE listings in the system</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
      >
        <DataTable
          columns={columns}
          data={approvedItems}
          actions={actions}
          onSearch={handleSearch}
          searchPlaceholder="Search by ID, item name, or OEM..."
          pageSize={10}
        />
      </motion.div>
    </div>
  )
}
