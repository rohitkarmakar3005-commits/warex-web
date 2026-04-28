import { useAppStore } from '../../store/appStore'
import { motion } from 'framer-motion'
import { GripVertical, ChevronRight } from 'lucide-react'

const STAGES = ['Quote Sent', 'Quote Accepted', 'In Transit', 'Delivered', 'Completed']

export default function DealsPipelinePage() {
  const { deals, moveDeal } = useAppStore()

  const dealsByStage = STAGES.reduce((acc, stage) => {
    acc[stage] = deals.filter(d => d.stage === stage)
    return acc
  }, {})

  const handleDragStart = (e, deal, stage) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('deal', JSON.stringify({ ...deal, fromStage: stage }))
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, toStage) => {
    e.preventDefault()
    const data = JSON.parse(e.dataTransfer.getData('deal'))
    if (data.fromStage !== toStage) {
      moveDeal(data.id, toStage)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Deals Pipeline</h1>
        <p className="text-[#666666]">Track deals through the sales funnel (drag to move)</p>
      </motion.div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {STAGES.map((stage, idx) => (
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage)}
            className="bg-white border border-[#E5E5E5] rounded-xl p-4 min-h-[600px] transition hover:shadow-md shadow-sm"
          >
            <div className="mb-4">
              <h3 className="font-bold text-[#1A1A1A] mb-1">{stage}</h3>
              <p className="text-xs text-[#666666]">{dealsByStage[stage].length} deals</p>
            </div>

            {/* Cards */}
            <div className="space-y-3">
              {dealsByStage[stage].map((deal, didx) => (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: didx * 0.05 }}
                  draggable
                  onDragStart={(e) => handleDragStart(e, deal, stage)}
                  className="bg-gray-50 border border-[#E5E5E5] rounded-lg p-3 cursor-grab active:cursor-grabbing hover:border-[#4A3A5C] hover:shadow-md transition group"
                >
                  <div className="flex gap-2 mb-2">
                    <GripVertical className="w-4 h-4 text-[#CCCCCC] group-hover:text-[#999999] transition flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-mono text-[#4A3A5C] text-sm font-bold">{deal.id}</p>
                      <p className="text-xs text-[#666666] mt-0.5">{deal.description}</p>
                    </div>
                  </div>
                  
                  <div className="bg-[#F3F1F7] rounded-lg p-2 mb-2 border border-[#E5E5E5]">
                    <p className="text-xs text-[#666666] mb-0.5">Value</p>
                    <p className="text-[#4A3A5C] font-bold">NPR {deal.value.toLocaleString()}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-1 text-xs">
                    <div>
                      <span className="text-[#666666]">Buyer:</span>
                      <p className="text-[#4A3A5C] font-mono">{deal.buyerCode}</p>
                    </div>
                    <div>
                      <span className="text-[#666666]">Seller:</span>
                      <p className="text-[#4A3A5C] font-mono">{deal.sellerCode}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-[#E5E5E5] rounded-lg p-4 text-center shadow-sm hover:shadow-md transition">
          <p className="text-3xl font-bold text-[#4A3A5C]">{deals.length}</p>
          <p className="text-xs text-[#666666] mt-1">Total Deals</p>
        </div>
        <div className="bg-white border border-[#E5E5E5] rounded-lg p-4 text-center shadow-sm hover:shadow-md transition">
          <p className="text-3xl font-bold text-[#4A3A5C]">{deals.filter(d => d.stage === 'Quote Sent').length}</p>
          <p className="text-xs text-[#666666] mt-1">Pending</p>
        </div>
        <div className="bg-white border border-[#E5E5E5] rounded-lg p-4 text-center shadow-sm hover:shadow-md transition">
          <p className="text-3xl font-bold text-[#4A3A5C]">{deals.filter(d => d.stage === 'In Transit').length}</p>
          <p className="text-xs text-[#666666] mt-1">In Transit</p>
        </div>
        <div className="bg-white border border-[#E5E5E5] rounded-lg p-4 text-center shadow-sm hover:shadow-md transition">
          <p className="text-3xl font-bold text-[#4A3A5C]">{deals.filter(d => d.stage === 'Completed').length}</p>
          <p className="text-xs text-[#666666] mt-1">Completed</p>
        </div>
      </motion.div>
    </div>
  )
}
