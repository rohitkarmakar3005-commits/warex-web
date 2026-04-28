import { useState } from 'react'
import { Upload, Download, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '../../components/ui/FormComponents'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

const STEPS = ['Download Template', 'Upload CSV', 'Preview', 'Map Fields', 'Confirm']

const mockResults = {
  approved: 196,
  needsCorrection: 4,
  errors: [
    { row: 5, errors: ['Missing OEM number'] },
    { row: 12, errors: ['Price out of range'] },
    { row: 18, errors: ['Invalid category'] },
    { row: 24, errors: ['Incomplete description'] },
  ]
}

export default function BulkUploadPage() {
  const [step, setStep] = useState(0)
  const [csvData, setCsvData] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleDownloadTemplate = () => {
    const csv = `Item Name,OEM Number,Make,Category,Condition,Year,Bid Price (NPR),Description,ETA
Deep Groove Ball Bearing,SKF-6205-2RS1,SKF,Bearings,New,2023,4200,SKF Deep groove ball bearing double sealed,24 Hours
Cylindrical Roller Bearing,FAG-NU205E-TVP2,FAG,Bearings,New,2022,8750,FAG cylindrical roller bearing,48 Hours`
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'warex-bulk-upload-template.csv'
    a.click()
    toast.success('Template downloaded')
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Simulate upload (faster)
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 50
      if (progress > 100) {
        progress = 100
        clearInterval(interval)
        setCsvData(file)
        setStep(2)
      }
      setUploadProgress(progress)
    }, 150)
  }

  const steps = [
    {
      title: 'Download Template',
      description: 'Get our pre-formatted CSV template',
      content: (
        <div className="text-center py-8">
          <Download className="w-16 h-16 text-[#4A3A5C] mx-auto mb-4" />
          <p className="text-[#666666] mb-6">Use our template to ensure correct formatting</p>
          <Button variant="primary" onClick={handleDownloadTemplate}>
            Download CSV Template
          </Button>
        </div>
      ),
    },
    {
      title: 'Upload CSV',
      description: 'Upload your populated CSV file',
      content: (
        <div className="space-y-6">
          <div className="border-2 border-dashed border-[#4A3A5C]/30 rounded-lg p-12 text-center hover:border-[#4A3A5C]/50 transition cursor-pointer">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
              id="csv-upload"
            />
            <label htmlFor="csv-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 text-[#4A3A5C] mx-auto mb-3" />
              <p className="text-[#1A1A1A] mb-1">Drag CSV here or click to browse</p>
              <p className="text-xs text-[#666666]">CSV format only, max 10MB</p>
            </label>
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
            <div>
              <div className="w-full bg-[#E5E5E5] rounded-full h-2 overflow-hidden">
                <motion.div
                  className="bg-[#4A3A5C] h-full"
                  animate={{ width: `${uploadProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-xs text-[#666666] mt-2 text-center">{Math.round(uploadProgress)}%</p>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Preview',
      description: 'Review the first 10 rows',
      content: (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F3F1F7] border-b border-[#E5E5E5]">
                <tr>
                  <th className="px-4 py-2 text-left text-[#1A1A1A] font-semibold">Item</th>
                  <th className="px-4 py-2 text-left text-[#1A1A1A] font-semibold">OEM</th>
                  <th className="px-4 py-2 text-left text-[#1A1A1A] font-semibold">Make</th>
                  <th className="px-4 py-2 text-left text-[#1A1A1A] font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {[...Array(5)].map((_, i) => (
                  <tr key={i} className="border-b border-[#E5E5E5]">
                    <td className="px-4 py-3 text-[#1A1A1A]">Sample Item {i + 1}</td>
                    <td className="px-4 py-3 text-[#666666] font-mono">PART-{1001 + i}</td>
                    <td className="px-4 py-3 text-[#1A1A1A]">Brand X</td>
                    <td className="px-4 py-3 text-[#4A3A5C] font-bold">NPR 5000</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#666666]">Showing first 5 of 200 rows</p>
        </div>
      ),
    },
    {
      title: 'Map Fields',
      description: 'Confirm field mapping',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {['Item Name', 'OEM Number', 'Make', 'Category', 'Condition', 'Bid Price'].map((field, idx) => (
              <div key={idx} className="bg-white border border-[#E5E5E5] rounded-lg p-3">
                <p className="text-xs text-[#666666] mb-1">{field}</p>
                <select className="w-full bg-white text-[#1A1A1A] text-sm rounded px-2 py-1 border border-[#E5E5E5] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C]">
                  <option>Column {idx + 1}</option>
                </select>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#4A3A5C] font-medium">Auto-mapped successfully ✓</p>
        </div>
      ),
    },
    {
      title: 'Confirm',
      description: 'Review results',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-[#4A3A5C]">{mockResults.approved}</p>
              <p className="text-xs text-[#666666] mt-1">Approved</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-amber-600">{mockResults.needsCorrection}</p>
              <p className="text-xs text-[#666666] mt-1">Needs Correction</p>
            </div>
          </div>

          {mockResults.errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-sm font-medium text-red-600 mb-2">Errors in rows:</p>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {mockResults.errors.map((err, idx) => (
                  <div key={idx} className="text-xs text-[#1A1A1A]">
                    <span className="text-red-600 font-mono">Row {err.row}:</span> {err.errors.join(', ')}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">Bulk Upload Listings</h1>
        <p className="text-[#666666]">Upload multiple items at once via CSV</p>
      </motion.div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {STEPS.map((s, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center flex-1"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
                idx <= step
                  ? 'bg-[#4A3A5C] text-white'
                  : 'bg-[#E5E5E5] text-[#999999]'
              }`}
            >
              {idx < step ? '✓' : idx + 1}
            </div>
            {idx < STEPS.length - 1 && (
              <div className={`flex-1 h-1 mx-2 transition ${idx < step ? 'bg-[#4A3A5C]' : 'bg-[#E5E5E5]'}`} />
            )}
          </motion.div>
        ))}
      </div>

      {/* Step Content */}
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-8 shadow-sm"
      >
        <h2 className="text-xl font-bold text-[#1A1A1A] mb-1">{steps[step].title}</h2>
        <p className="text-[#666666] text-sm mb-6">{steps[step].description}</p>
        {steps[step].content}
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex gap-3 justify-between">
        <Button
          variant="secondary"
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
        >
          Back
        </Button>
        <Button
          variant="primary"
          onClick={() => {
            if (step === STEPS.length - 1) {
              toast.success('Upload completed!')
              setStep(0)
            } else {
              setStep(Math.min(STEPS.length - 1, step + 1))
            }
          }}
        >
          {step === STEPS.length - 1 ? 'Complete Upload' : 'Next'}
          {step < STEPS.length - 1 && <ChevronRight className="w-4 h-4 ml-1" />}
        </Button>
      </div>
    </div>
  )
}
