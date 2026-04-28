import { useState } from 'react'
import { useAppStore } from '../../store/appStore'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/FormComponents'
import { ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function MatchingEnginePage() {
  const { requests, inventory, matchRequest } = useAppStore()
  const [selectedRequest, setSelectedRequest] = useState(requests[0])

  const liveInventory = inventory.filter(i => i.status === 'LIVE')

  // Simple matching algorithm - find items that might match the request
  const matchedItems = liveInventory.filter(item => {
    const searchTerm = (selectedRequest?.description || '').toLowerCase()
    return (
      item.name.toLowerCase().includes(searchTerm.split(' ')[0]) ||
      item.category.toLowerCase().includes(searchTerm.split(' ')[0])
    )
  }).slice(0, 5)

  const handleMatch = (itemId) => {
    if (selectedRequest) {
      matchRequest(selectedRequest.id, itemId, Math.floor(Math.random() * 100000) + 50000)
      toast.success('Item matched to request')
      const nextRequest = requests.find(r => r.status === 'Pending')
      if (nextRequest) setSelectedRequest(nextRequest)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Matching Engine</h1>
        <p className="text-[#666666]">Match buyer requests to available inventory</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Requests List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white border border-[#E5E5E5] rounded-xl p-4 max-h-96 overflow-y-auto shadow-sm">
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Pending Requests</h3>
            <div className="space-y-2">
              {requests.filter(r => r.status === 'Pending').map((req, idx) => (
                <button
                  key={req.id}
                  onClick={() => setSelectedRequest(req)}
                  className={`w-full text-left p-3 rounded-lg border transition ${
                    selectedRequest?.id === req.id
                      ? 'bg-purple-100 border-purple-300'
                      : 'bg-gray-50 border-[#E5E5E5] hover:border-purple-300'
                  }`}
                >
                  <p className="font-mono text-[#4A3A5C] text-sm">{req.id}</p>
                  <p className="text-[#666666] text-xs mt-1 truncate">{req.description}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Request Details & Matches */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Request Details */}
          {selectedRequest && (
            <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Request Details</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-[#666666]">Request ID</p>
                  <p className="text-[#4A3A5C] font-mono font-bold mt-1">{selectedRequest.id}</p>
                </div>
                <div>
                  <p className="text-xs text-[#666666]">Buyer</p>
                  <p className="text-[#4A3A5C] font-mono font-bold mt-1">{selectedRequest.buyerCode}</p>
                </div>
                <div>
                  <p className="text-xs text-[#666666]">Urgency</p>
                  <p className="text-[#1A1A1A] font-semibold mt-1">{selectedRequest.urgency}</p>
                </div>
                <div>
                  <p className="text-xs text-[#666666]">Status</p>
                  <p className="text-[#1A1A1A] font-semibold mt-1">{selectedRequest.status}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-[#666666] mb-1">Description</p>
                <p className="text-[#1A1A1A]">{selectedRequest.description}</p>
              </div>
            </div>
          )}

          {/* Matched Items */}
          <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Suggested Matches</h3>
            {matchedItems.length > 0 ? (
              <div className="space-y-3">
                {matchedItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-gray-50 border border-[#E5E5E5] rounded-lg p-4 flex items-start justify-between hover:shadow-md transition"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-[#1A1A1A]">{item.name}</p>
                        <div className="px-2 py-0.5 bg-purple-100 text-[#4A3A5C] text-xs rounded border border-purple-300">
                          {Math.floor(Math.random() * 40 + 60)}% match
                        </div>
                      </div>
                      <p className="text-xs text-[#666666] mb-2">
                        <span className="text-[#1A1A1A]">OEM: {item.oem}</span>
                        <span className="mx-2">•</span>
                        <span className="text-[#1A1A1A]">{item.condition}</span>
                      </p>
                      <p className="text-[#4A3A5C] font-bold">NPR {item.bidPrice.toLocaleString()}</p>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleMatch(item.id)}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-[#666666] text-center py-4">No matches found</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
