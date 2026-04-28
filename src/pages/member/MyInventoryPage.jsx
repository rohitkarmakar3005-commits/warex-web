import { useAppStore } from '../../store/appStore'
import { useAuthStore } from '../../store/authStore'
import DataTable from '../../components/ui/DataTable'
import { Edit2, Trash2, RotateCcw } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Modal from '../../components/ui/Modal'
import toast from 'react-hot-toast'

export default function MyInventoryPage() {
  const { inventory, updateListingStatus, fetchMyProducts, isLoadingInventory } = useAppStore()
  const { user, token } = useAuthStore()
  const [selectedListing, setSelectedListing] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Fetch products from API when component mounts or user changes
  useEffect(() => {
    if (user && token) {
      fetchMyProducts(token)
    }
  }, [user, token, fetchMyProducts])

  // Filter listings by seller code (current user's listings)
  const myListings = inventory.filter(i => i.sellerCode === user?.id)

  const statusColors = {
    'DRAFT': 'bg-[#E8E3F0] text-[#4A3A5C] border-[#4A3A5C]/30',
    'PENDING REVIEW': 'bg-amber-100 text-amber-800 border-amber-300',
    'LIVE': 'bg-green-100 text-green-800 border-green-300',
    'NEEDS CORRECTION': 'bg-orange-100 text-orange-800 border-orange-300',
    'REJECTED': 'bg-red-100 text-red-800 border-red-300',
  }

  const columns = [
    { key: 'name', label: 'Item Name', sortable: true, render: (row) => (
      <div>
        <p className="font-medium text-[#1A1A1A]">{row.name}</p>
        <p className="text-xs text-[#999999] mt-0.5">{row.oem}</p>
      </div>
    )},
    { key: 'condition', label: 'Condition', sortable: true },
    { key: 'bidPrice', label: 'Bid Price', sortable: true, render: (row) => `NPR ${row.bidPrice.toLocaleString()}` },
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
  ]

  const actions = (row) => [
    row.status === 'DRAFT' && {
      label: 'Edit',
      onClick: () => toast.success('Edit feature coming soon'),
      className: 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-700 border border-blue-500/30',
    },
    row.status === 'NEEDS CORRECTION' && {
      label: 'Resubmit',
      onClick: () => {
        updateListingStatus(row.id, 'PENDING REVIEW')
        toast.success('Item resubmitted for review')
      },
      className: 'bg-orange-500/10 hover:bg-orange-500/20 text-orange-700 border border-orange-500/30',
    },
    {
      label: 'View',
      onClick: () => {
        setSelectedListing(row)
        setIsModalOpen(true)
      },
      className: 'bg-[#E5E5E5] hover:bg-[#D9D9D9] text-[#1A1A1A] border border-[#E5E5E5]',
    },
  ].filter(Boolean)

  const handleSearch = (data, term) => {
    return data.filter(item =>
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
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">My Inventory</h1>
        <p className="text-[#666666]">Manage your spare parts listings</p>
      </motion.div>

      {isLoadingInventory ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center bg-[#F9F9FB] border-2 border-dashed border-[#E5E5E5] rounded-xl"
        >
          <div className="w-8 h-8 border-3 border-[#4A3A5C]/20 border-t-[#4A3A5C] rounded-full animate-spin mb-4" />
          <p className="text-[#666666]">Loading your inventory...</p>
        </motion.div>
      ) : myListings.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white border border-[#E5E5E5] rounded-xl p-6 hover:shadow-md transition"
        >
          <DataTable
            columns={columns}
            data={myListings}
            actions={actions}
            onSearch={handleSearch}
            searchPlaceholder="Search by item name or OEM..."
            pageSize={10}
          />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center bg-[#F9F9FB] border-2 border-dashed border-[#E5E5E5] rounded-xl"
        >
          <p className="text-[#666666] mb-2">No inventory items yet</p>
          <p className="text-[#999999] text-sm">Start by adding your first spare part listing</p>
        </motion.div>
      )}

      {/* Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedListing?.name}
        size="lg"
      >
        {selectedListing && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[#666666]">OEM Number</p>
                <p className="text-[#1A1A1A] font-mono font-bold mt-1">{selectedListing.oem}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Make/Brand</p>
                <p className="text-[#1A1A1A] font-semibold mt-1">{selectedListing.make}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Condition</p>
                <p className="text-[#1A1A1A] font-semibold mt-1">{selectedListing.condition}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Year</p>
                <p className="text-[#1A1A1A] font-semibold mt-1">{selectedListing.year}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Bid Price</p>
                <p className="text-[#4A3A5C] font-bold text-lg mt-1">NPR {selectedListing.bidPrice.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Status</p>
                <p className={`text-[#1A1A1A] font-semibold mt-1 px-3 py-1 rounded-full text-xs w-fit border ${statusColors[selectedListing.status]}`}>
                  {selectedListing.status}
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Description</p>
              <p className="text-[#1A1A1A] mt-1">{selectedListing.description}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">ETA</p>
              <p className="text-[#1A1A1A] font-semibold mt-1">{selectedListing.eta}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
