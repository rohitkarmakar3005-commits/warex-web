import { useState, useMemo } from 'react'
import { Search, ChevronDown, ChevronUp, TrendingUp, Zap, X } from 'lucide-react'
import { useAppStore } from '../../store/appStore'
import { useAuthStore } from '../../store/authStore'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Fuse from 'fuse.js'
import InterestPopup from '../../components/ui/InterestPopup'
import { INDUSTRIES } from '../../data/mockData'

const MAIN_CATEGORIES = ['Machine', 'Part', 'Equipment', 'Component']
const SUB_CATEGORIES = ['Bearings', 'Motors', 'PLCs', 'Pumps', 'Gearboxes', 'Sensors', 'Hydraulics', 'Drives', 'Electrical', 'Pneumatics']
const BRANDS = ['Siemens', 'ABB', 'SKF', 'FAG', 'Parker', 'Schneider', 'Danfoss', 'Bosch', 'Generic']
const AVAILABILITY_OPTIONS = ['Available Now', 'Limited Stock', 'On Request']
const LISTING_AGE_OPTIONS = ['Today', 'This Week', 'This Month']

export default function SearchPage() {
  const { inventory, addLead } = useAppStore()
  const { isAuthenticated } = useAuthStore()
  
  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedIndustry, setSelectedIndustry] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedSubCategory, setSelectedSubCategory] = useState('')
  const [machineType, setMachineType] = useState('')
  const [partNumber, setPartNumber] = useState('')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedCondition, setSelectedCondition] = useState('')
  const [selectedAvailability, setSelectedAvailability] = useState('')
  const [selectedETA, setSelectedETA] = useState('')
  const [priceRange, setPriceRange] = useState([0, 500000])
  const [selectedListingAge, setSelectedListingAge] = useState('')
  
  // UI State
  const [expandedFilters, setExpandedFilters] = useState({
    industry: false,
    category: false,
    subCategory: false,
    brand: false,
    condition: false,
    availability: false,
    eta: false,
    price: true,
    listingAge: false,
  })
  
  const [interestPopupOpen, setInterestPopupOpen] = useState(false)
  const [selectedListing, setSelectedListing] = useState(null)

  const liveInventory = inventory.filter(i => i.status === 'LIVE')

  // Get industry names for filtering
  const industries = INDUSTRIES.map(ind => ind.name)
  const conditions = ['New', 'Used', 'Refurbished', 'For Parts']
  const etas = ['Same Day', '24 Hours', '48 Hours', '3–5 Days']

  const suggestCorrection = (term) => {
    if (!term || term.length < 2) return null
    const searchData = liveInventory.map(item => ({
      id: item.id,
      name: item.name,
      oem: item.oem,
      make: item.make,
    }))
    const fuse = new Fuse(searchData, {
      keys: ['name', 'oem', 'make'],
      threshold: 0.35,
      distance: 100,
      minMatchCharLength: 2,
      ignoreLocation: true,
    })
    const results = fuse.search(term)
    if (results.length > 0) {
      const bestMatch = results[0].item
      if (bestMatch.name.toLowerCase() !== term.toLowerCase()) {
        return bestMatch.name
      }
    }
    return null
  }

  const filteredInventory = useMemo(() => {
    let results = liveInventory

    // Search
    if (searchTerm) {
      const searchData = liveInventory.map(item => ({
        id: item.id,
        name: item.name,
        oem: item.oem,
        make: item.make,
      }))
      const fuse = new Fuse(searchData, {
        keys: ['name', 'oem', 'make'],
        threshold: 0.4,
        distance: 100,
        minMatchCharLength: 2,
      })
      const searchResults = fuse.search(searchTerm)
      const matchedIds = searchResults.map(r => r.item.id)
      results = results.filter(item => matchedIds.includes(item.id))
    }

    // Apply filters
    results = results.filter(item => {
      const matchesIndustry = !selectedIndustry || item.industry === selectedIndustry
      const matchesCategory = !selectedCategory || item.category === selectedCategory
      const matchesSubCategory = !selectedSubCategory || item.category === selectedSubCategory
      const matchesMachineType = !machineType || item.name.toLowerCase().includes(machineType.toLowerCase())
      const matchesPartNumber = !partNumber || item.oem.toLowerCase().includes(partNumber.toLowerCase())
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(item.make)
      const matchesCondition = !selectedCondition || item.condition === selectedCondition
      const matchesAvailability = !selectedAvailability || item.availability === selectedAvailability
      const matchesETA = !selectedETA || item.eta === selectedETA
      const matchesPrice = item.bidPrice >= priceRange[0] && item.bidPrice <= priceRange[1]

      return matchesIndustry && matchesCategory && matchesSubCategory && matchesMachineType && 
             matchesPartNumber && matchesBrand && matchesCondition && matchesAvailability && 
             matchesETA && matchesPrice
    })

    return results
  }, [searchTerm, selectedIndustry, selectedCategory, selectedSubCategory, machineType, 
      partNumber, selectedBrands, selectedCondition, selectedAvailability, selectedETA, 
      priceRange, liveInventory])

  const suggestion = suggestCorrection(searchTerm)
  const formatPrice = (price) => `NPR ${(price || 0).toLocaleString()}`

  // Get active filters
  const activeFilters = [
    selectedIndustry && { key: 'industry', value: selectedIndustry, label: selectedIndustry },
    selectedCategory && { key: 'category', value: selectedCategory, label: selectedCategory },
    selectedSubCategory && { key: 'subCategory', value: selectedSubCategory, label: selectedSubCategory },
    machineType && { key: 'machineType', value: machineType, label: `Machine: ${machineType}` },
    partNumber && { key: 'partNumber', value: partNumber, label: `Part: ${partNumber}` },
    selectedBrands.length > 0 && { key: 'brands', value: selectedBrands, label: `Brands: ${selectedBrands.join(', ')}` },
    selectedCondition && { key: 'condition', value: selectedCondition, label: selectedCondition },
    selectedAvailability && { key: 'availability', value: selectedAvailability, label: selectedAvailability },
    selectedETA && { key: 'eta', value: selectedETA, label: selectedETA },
    selectedListingAge && { key: 'listingAge', value: selectedListingAge, label: selectedListingAge },
  ].filter(Boolean)

  const clearFilter = (filterKey) => {
    switch(filterKey) {
      case 'industry': setSelectedIndustry(''); break
      case 'category': setSelectedCategory(''); break
      case 'subCategory': setSelectedSubCategory(''); break
      case 'machineType': setMachineType(''); break
      case 'partNumber': setPartNumber(''); break
      case 'brands': setSelectedBrands([]); break
      case 'condition': setSelectedCondition(''); break
      case 'availability': setSelectedAvailability(''); break
      case 'eta': setSelectedETA(''); break
      case 'listingAge': setSelectedListingAge(''); break
      default: break
    }
  }

  const clearAllFilters = () => {
    setSearchTerm('')
    setSelectedIndustry('')
    setSelectedCategory('')
    setSelectedSubCategory('')
    setMachineType('')
    setPartNumber('')
    setSelectedBrands([])
    setSelectedCondition('')
    setSelectedAvailability('')
    setSelectedETA('')
    setPriceRange([0, 500000])
    setSelectedListingAge('')
  }

  const handleInterestedClick = (item) => {
    setSelectedListing(item)
    setInterestPopupOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-[#4A3A5C]/10 to-white border border-[#E5E5E5] rounded-xl p-6 hover:shadow-md transition">
        <h1 className="text-2xl font-bold text-[#1A1A1A] mb-4">Search Inventory</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#999999]" />
          <input
            type="text"
            placeholder="Search by item name, OEM number, brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-[#E5E5E5] rounded-lg text-[#1A1A1A] placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#4A3A5C]"
          />
        </div>
      </div>

      {/* Suggestion Box */}
      {suggestion && searchTerm !== suggestion && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 flex items-center gap-3"
        >
          <Zap className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <p className="text-sm text-[#666666]">Did you mean: 
            <button
              onClick={() => setSearchTerm(suggestion)}
              className="ml-2 text-blue-600 hover:text-blue-700 font-medium transition"
            >
              {suggestion}
            </button>
          </p>
        </motion.div>
      )}

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 items-center">
          {activeFilters.map((filter, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="inline-flex items-center gap-2 bg-[#4A3A5C]/10 border border-[#4A3A5C]/30 text-[#4A3A5C] px-3 py-1.5 rounded-full text-sm"
            >
              <span>{filter.label}</span>
              <button
                onClick={() => clearFilter(filter.key)}
                className="hover:text-[#574B66] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
          <button
            onClick={clearAllFilters}
            className="text-xs text-[#999999] hover:text-[#1A1A1A] transition ml-2"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Filters Sidebar - 11 Filters */}
        <div className="lg:col-span-1 space-y-4">
          {/* 1. Industry */}
          <div className="bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, industry: !p.industry }))}
              className="w-full px-4 py-3 flex items-center justify-between text-[#1A1A1A] hover:bg-[#F9F9FB] transition"
            >
              <span className="font-semibold text-sm">Industry</span>
              {expandedFilters.industry ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.industry && (
              <div className="px-4 py-3 border-t border-[#E5E5E5] space-y-2 max-h-48 overflow-y-auto">
                {industries.map(ind => (
                  <label key={ind} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="industry"
                      value={ind}
                      checked={selectedIndustry === ind}
                      onChange={(e) => setSelectedIndustry(e.target.value)}
                      className="w-4 h-4 accent-[#4A3A5C] cursor-pointer"
                    />
                    <span className="text-sm text-[#666666]">{ind}</span>
                  </label>
                ))}
                {selectedIndustry && (
                  <button
                    onClick={() => setSelectedIndustry('')}
                    className="text-xs text-[#999999] hover:text-[#4A3A5C] mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 2. Category */}
          <div className="bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, category: !p.category }))}
              className="w-full px-4 py-3 flex items-center justify-between text-[#1A1A1A] hover:bg-[#F9F9FB] transition"
            >
              <span className="font-semibold text-sm">Category</span>
              {expandedFilters.category ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.category && (
              <div className="px-4 py-3 border-t border-[#E5E5E5] space-y-2">
                {MAIN_CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={selectedCategory === cat}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-4 h-4 accent-[#4A3A5C] cursor-pointer"
                    />
                    <span className="text-sm text-[#666666]">{cat}</span>
                  </label>
                ))}
                {selectedCategory && (
                  <button
                    onClick={() => setSelectedCategory('')}
                    className="text-xs text-[#999999] hover:text-[#4A3A5C] mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 3. Sub-Category */}
          <div className="bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, subCategory: !p.subCategory }))}
              className="w-full px-4 py-3 flex items-center justify-between text-[#1A1A1A] hover:bg-[#F9F9FB] transition"
            >
              <span className="font-semibold text-sm">Sub-Category</span>
              {expandedFilters.subCategory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.subCategory && (
              <div className="px-4 py-3 border-t border-[#E5E5E5] space-y-2 max-h-48 overflow-y-auto">
                {SUB_CATEGORIES.map(sub => (
                  <label key={sub} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="subCategory"
                      value={sub}
                      checked={selectedSubCategory === sub}
                      onChange={(e) => setSelectedSubCategory(e.target.value)}
                      className="w-4 h-4 accent-[#4A3A5C] cursor-pointer"
                    />
                    <span className="text-sm text-[#666666]">{sub}</span>
                  </label>
                ))}
                {selectedSubCategory && (
                  <button
                    onClick={() => setSelectedSubCategory('')}
                    className="text-xs text-[#999999] hover:text-[#4A3A5C] mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 4. Machine Type */}
          <div className="bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, machineType: !p.machineType }))}
              className="w-full px-4 py-3 flex items-center justify-between text-[#1A1A1A] hover:bg-[#F9F9FB] transition"
            >
              <span className="font-semibold text-sm">Machine Type</span>
              {expandedFilters.machineType ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.machineType && (
              <div className="px-4 py-3 border-t border-[#E5E5E5]">
                <input
                  type="text"
                  placeholder="e.g., Bearing, Motor..."
                  value={machineType}
                  onChange={(e) => setMachineType(e.target.value)}
                  className="w-full px-2 py-2 bg-white border border-[#E5E5E5] rounded text-[#1A1A1A] text-sm placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#4A3A5C]"
                />
              </div>
            )}
          </div>

          {/* 5. Part / Model No */}
          <div className="bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-md transition">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, partNumber: !p.partNumber }))}
              className="w-full px-4 py-3 flex items-center justify-between text-[#1A1A1A] hover:bg-[#F9F9FB] transition"
            >
              <span className="font-semibold text-sm">Part / Model No</span>
              {expandedFilters.partNumber ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.partNumber && (
              <div className="px-4 py-3 border-t border-[#E5E5E5]">
                <input
                  type="text"
                  placeholder="e.g., SKF-6205..."
                  value={partNumber}
                  onChange={(e) => setPartNumber(e.target.value)}
                  className="w-full px-2 py-2 bg-white border border-[#E5E5E5] rounded text-[#1A1A1A] text-sm placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#4A3A5C]"
                />
              </div>
            )}
          </div>

          {/* 6. Brand (multi-select) */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, brand: !p.brand }))}
              className="w-full px-4 py-3 flex items-center justify-between text-white hover:bg-slate-700/50 transition"
            >
              <span className="font-semibold text-sm">Brand</span>
              {expandedFilters.brand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.brand && (
              <div className="px-4 py-3 border-t border-slate-700 space-y-2 max-h-48 overflow-y-auto">
                {BRANDS.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedBrands([...selectedBrands, brand])
                        } else {
                          setSelectedBrands(selectedBrands.filter(b => b !== brand))
                        }
                      }}
                      className="w-4 h-4 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-300">{brand}</span>
                  </label>
                ))}
                {selectedBrands.length > 0 && (
                  <button
                    onClick={() => setSelectedBrands([])}
                    className="text-xs text-slate-400 hover:text-emerald-400 mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 7. Condition */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, condition: !p.condition }))}
              className="w-full px-4 py-3 flex items-center justify-between text-white hover:bg-slate-700/50 transition"
            >
              <span className="font-semibold text-sm">Condition</span>
              {expandedFilters.condition ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.condition && (
              <div className="px-4 py-3 border-t border-slate-700 space-y-2">
                {conditions.map(cond => (
                  <label key={cond} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      value={cond}
                      checked={selectedCondition === cond}
                      onChange={(e) => setSelectedCondition(e.target.value)}
                      className="w-4 h-4 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-300">{cond}</span>
                  </label>
                ))}
                {selectedCondition && (
                  <button
                    onClick={() => setSelectedCondition('')}
                    className="text-xs text-slate-400 hover:text-emerald-400 mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 8. Availability */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, availability: !p.availability }))}
              className="w-full px-4 py-3 flex items-center justify-between text-white hover:bg-slate-700/50 transition"
            >
              <span className="font-semibold text-sm">Availability</span>
              {expandedFilters.availability ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.availability && (
              <div className="px-4 py-3 border-t border-slate-700 space-y-2">
                {AVAILABILITY_OPTIONS.map(opt => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="availability"
                      value={opt}
                      checked={selectedAvailability === opt}
                      onChange={(e) => setSelectedAvailability(e.target.value)}
                      className="w-4 h-4 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-300">{opt}</span>
                  </label>
                ))}
                {selectedAvailability && (
                  <button
                    onClick={() => setSelectedAvailability('')}
                    className="text-xs text-slate-400 hover:text-emerald-400 mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 9. Delivery ETA */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, eta: !p.eta }))}
              className="w-full px-4 py-3 flex items-center justify-between text-white hover:bg-slate-700/50 transition"
            >
              <span className="font-semibold text-sm">Delivery ETA</span>
              {expandedFilters.eta ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.eta && (
              <div className="px-4 py-3 border-t border-slate-700 space-y-2">
                {etas.map(eta => (
                  <label key={eta} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="eta"
                      value={eta}
                      checked={selectedETA === eta}
                      onChange={(e) => setSelectedETA(e.target.value)}
                      className="w-4 h-4 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-300">{eta}</span>
                  </label>
                ))}
                {selectedETA && (
                  <button
                    onClick={() => setSelectedETA('')}
                    className="text-xs text-slate-400 hover:text-emerald-400 mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 10. Price Range */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, price: !p.price }))}
              className="w-full px-4 py-3 flex items-center justify-between text-white hover:bg-slate-700/50 transition"
            >
              <span className="font-semibold text-sm">Price Range</span>
              {expandedFilters.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.price && (
              <div className="px-4 py-3 border-t border-slate-700 space-y-3">
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                  className="w-full"
                />
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full"
                />
                <div className="text-xs text-slate-400 text-center">
                  {formatPrice(priceRange[0])} — {formatPrice(priceRange[1])}
                </div>
              </div>
            )}
          </div>

          {/* 11. Listing Age */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedFilters(p => ({ ...p, listingAge: !p.listingAge }))}
              className="w-full px-4 py-3 flex items-center justify-between text-white hover:bg-slate-700/50 transition"
            >
              <span className="font-semibold text-sm">Listing Age</span>
              {expandedFilters.listingAge ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {expandedFilters.listingAge && (
              <div className="px-4 py-3 border-t border-slate-700 space-y-2">
                {LISTING_AGE_OPTIONS.map(age => (
                  <label key={age} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="listingAge"
                      value={age}
                      checked={selectedListingAge === age}
                      onChange={(e) => setSelectedListingAge(e.target.value)}
                      className="w-4 h-4 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-300">{age}</span>
                  </label>
                ))}
                {selectedListingAge && (
                  <button
                    onClick={() => setSelectedListingAge('')}
                    className="text-xs text-slate-400 hover:text-emerald-400 mt-2"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Results Grid */}
        <div className="lg:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-slate-300">
              Showing <span className="text-emerald-400 font-bold">{filteredInventory.length}</span> results
            </p>
          </div>

          {filteredInventory.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredInventory.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50 rounded-lg overflow-hidden transition group"
                >
                  {/* Image */}
                  <div
                    style={{ backgroundColor: item.imageColor }}
                    className="h-40 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center relative overflow-hidden"
                  >
                    <TrendingUp className="w-12 h-12 text-slate-600 opacity-50" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-white group-hover:text-emerald-400 transition truncate">{item.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">OEM: <span className="text-slate-300 font-mono">{item.oem}</span></p>
                      <p className="text-xs text-slate-400 mt-1">Category: <span className="text-emerald-400">{item.category}</span></p>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-slate-500">Make</p>
                        <p className="text-slate-300 font-medium">{item.make}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Condition</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <div className={`w-2 h-2 rounded-full ${
                            item.condition === 'New' ? 'bg-green-400' :
                            item.condition === 'Used' ? 'bg-yellow-400' :
                            item.condition === 'Refurbished' ? 'bg-blue-400' : 'bg-red-400'
                          }`} />
                          <span className="text-slate-300">{item.condition}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-slate-500">Year</p>
                        <p className="text-slate-300">{item.year}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">ETA</p>
                        <p className="text-slate-300">{item.eta}</p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="bg-slate-700/50 rounded-lg p-3">
                      <p className="text-xs text-slate-400 mb-1">Est. Price</p>
                      <p className="text-lg font-bold text-emerald-400">{formatPrice(item.bidPrice)}</p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-2">
                      {isAuthenticated ? (
                        <>
                          <button
                            onClick={() => handleInterestedClick(item)}
                            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2.5 rounded-lg transition text-center text-sm"
                          >
                            Interested
                          </button>
                          <Link
                            to="/dashboard/request-quote"
                            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-medium py-2.5 rounded-lg transition text-center text-sm"
                          >
                            Quote
                          </Link>
                        </>
                      ) : (
                        <button
                          onClick={() => handleInterestedClick(item)}
                          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2.5 rounded-lg transition text-center"
                        >
                          Interested
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Search className="w-12 h-12 text-slate-600 mb-4" />
              <p className="text-slate-300 mb-2">No items found</p>
              <p className="text-slate-400 text-sm mb-6">Try adjusting your filters or search term</p>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="text-emerald-400 hover:text-emerald-300 text-sm font-medium"
                >
                  Register to raise an RFQ →
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Interest Popup */}
      <InterestPopup 
        isOpen={interestPopupOpen} 
        onClose={() => setInterestPopupOpen(false)} 
        listing={selectedListing}
      />
    </div>
  )
}

