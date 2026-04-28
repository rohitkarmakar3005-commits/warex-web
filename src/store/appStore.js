import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { INVENTORY_ITEMS, NOTIFICATIONS, ALL_BUYER_REQUESTS, DEALS_PIPELINE, GUEST_LEADS } from '../data/mockData'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const useAppStore = create(
  persist(
    (set, get) => ({
  // Inventory state - initialized empty, will be fetched from API
  inventory: [],
  isLoadingInventory: false,
  inventoryError: null,

  // Fetch user's own products from API
  fetchMyProducts: async (token) => {
    try {
      set({ isLoadingInventory: true, inventoryError: null })
      const response = await fetch(`${API_URL}/api/protected/my-products`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      
      const data = await response.json()
      // Map database fields to UI fields
      const mappedProducts = (data.products || []).map(p => ({
        id: p.id,
        name: p.name,
        oem: p.oem,
        make: p.make,
        manufacturer: p.manufacturer,
        condition: p.condition,
        year: p.year,
        bidPrice: p.bid_price,
        description: p.description,
        eta: p.eta,
        availability: p.availability,
        imageColor: p.image_color || '#1a3a5c',
        status: p.status?.toUpperCase() || 'DRAFT',
        submittedDate: p.submitted_date,
        approvedDate: p.approved_date,
        sellerCode: p.seller_id, // Will be used for filtering
      }))
      
      set({ inventory: mappedProducts, isLoadingInventory: false })
      return mappedProducts
    } catch (error) {
      console.error('Error fetching products:', error)
      set({ inventoryError: error.message, isLoadingInventory: false })
      return []
    }
  },

  // Fetch all products (for buyers/public view)
  fetchAllProducts: async (token) => {
    try {
      set({ isLoadingInventory: true, inventoryError: null })
      const response = await fetch(`${API_URL}/api/products/all`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      
      const data = await response.json()
      const mappedProducts = (data.products || []).map(p => ({
        id: p.id,
        name: p.name,
        oem: p.oem,
        make: p.make,
        manufacturer: p.manufacturer,
        condition: p.condition,
        year: p.year,
        bidPrice: p.bid_price,
        description: p.description,
        eta: p.eta,
        availability: p.availability,
        imageColor: p.image_color || '#1a3a5c',
        status: p.status?.toUpperCase() || 'DRAFT',
        submittedDate: p.submitted_date,
        approvedDate: p.approved_date,
        sellerCode: p.seller_id,
      }))
      
      set({ inventory: mappedProducts, isLoadingInventory: false })
      return mappedProducts
    } catch (error) {
      console.error('Error fetching all products:', error)
      set({ inventoryError: error.message, isLoadingInventory: false })
      return []
    }
  },

  // Fetch pending products for admin review
  fetchPendingProducts: async (token) => {
    try {
      set({ isLoadingInventory: true, inventoryError: null })
      const response = await fetch(`${API_URL}/api/protected/admin/pending-products`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch pending products')
      }
      
      const data = await response.json()
      const mappedProducts = (data.products || []).map(p => ({
        id: p.id,
        name: p.name,
        oem: p.oem,
        make: p.make,
        manufacturer: p.manufacturer,
        condition: p.condition,
        year: p.year,
        bidPrice: p.bid_price,
        description: p.description,
        eta: p.eta,
        availability: p.availability,
        imageColor: p.image_color || '#1a3a5c',
        status: 'PENDING REVIEW',
        submittedDate: p.submitted_date,
        approvedDate: p.approved_date,
        sellerCode: p.seller_id,
        sellerName: p.seller_name,
        sellerEmail: p.seller_email,
        sellerCompany: p.seller_company,
      }))
      
      set({ inventory: mappedProducts, isLoadingInventory: false })
      return mappedProducts
    } catch (error) {
      console.error('Error fetching pending products:', error)
      set({ inventoryError: error.message, isLoadingInventory: false })
      return []
    }
  },
  
  
  updateListingStatus: (id, status, extra = {}) => {
    set(state => ({
      inventory: state.inventory.map(item =>
        item.id === id ? { ...item, status, ...extra } : item
      )
    }))
  },

  addListing: (listing) => {
    const newId = 'WX-' + (1100 + get().inventory.length)
    const newListing = {
      ...listing,
      id: newId,
      status: 'PENDING REVIEW',
      sellerCode: 'WX-S-001',
      submittedDate: new Date().toISOString().split('T')[0],
      approvedDate: null,
      imageColor: '#1a3a5c',
      // Pricing fields
      sellerBidPrice: listing.bidPrice || 0,
      adminCounterPrice: null,
      finalSalePrice: null,
      buyerVisibleRange: { min: 0, max: 0 },
      pricingStatus: 'Pending', // Pending, Counter Sent, Accepted, Rejected, Finalized
    }
    set(state => ({ inventory: [newListing, ...state.inventory] }))
    return newId
  },

  // Pricing logic - Calculate buyer visible range (seller bid ± range)
  calculateBuyerVisibleRange: (sellerBid) => {
    if (!sellerBid) return { min: 0, max: 0 }
    const min = Math.round(sellerBid * 0.95) // -5%
    const max = Math.round(sellerBid * 1.20) // +20%
    return { min, max }
  },

  // Update seller bid price and recalculate buyer visible range
  updateSellerBidPrice: (id, bidPrice) => {
    set(state => ({
      inventory: state.inventory.map(item =>
        item.id === id
          ? {
              ...item,
              bidPrice,
              sellerBidPrice: bidPrice,
              buyerVisibleRange: get().calculateBuyerVisibleRange(bidPrice)
            }
          : item
      )
    }))
  },

  // Admin counter price - seller bid gets counter offer
  setAdminCounterPrice: (id, counterPrice) => {
    set(state => ({
      inventory: state.inventory.map(item =>
        item.id === id
          ? {
              ...item,
              adminCounterPrice: counterPrice,
              pricingStatus: 'Counter Sent',
              // Buyer still sees range based on HIGHER value (seller bid)
              // This ensures buyer sees max range
            }
          : item
      )
    }))
  },

  // Accept counter price - finalizes sale price
  acceptCounterPrice: (id) => {
    set(state => ({
      inventory: state.inventory.map(item =>
        item.id === id && item.adminCounterPrice
          ? {
              ...item,
              finalSalePrice: item.adminCounterPrice,
              pricingStatus: 'Accepted',
            }
          : item
      )
    }))
  },

  // Reject counter price - revert to seller bid
  rejectCounterPrice: (id) => {
    set(state => ({
      inventory: state.inventory.map(item =>
        item.id === id
          ? {
              ...item,
              adminCounterPrice: null,
              pricingStatus: 'Rejected',
            }
          : item
      )
    }))
  },

  // Finalize sale price
  finalizeSalePrice: (id, finalPrice) => {
    set(state => ({
      inventory: state.inventory.map(item =>
        item.id === id
          ? {
              ...item,
              finalSalePrice: finalPrice,
              pricingStatus: 'Finalized',
            }
          : item
      )
    }))
  },

  // Requests state
  requests: [...ALL_BUYER_REQUESTS],

  addRequest: (req) => {
    const newId = 'REQ-' + (2220 + get().requests.length)
    const newReq = {
      ...req,
      id: newId,
      buyerCode: 'WX-B-001',
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      matchedItem: null,
      quoteValue: null,
    }
    set(state => ({ requests: [newReq, ...state.requests] }))
    return newId
  },

  matchRequest: (reqId, itemId, quoteValue) => {
    set(state => ({
      requests: state.requests.map(r =>
        r.id === reqId
          ? { ...r, status: 'Quote Sent', matchedItem: itemId, quoteValue }
          : r
      )
    }))
  },

  // Deals state
  deals: [...DEALS_PIPELINE],

  moveDeal: (dealId, newStage) => {
    set(state => ({
      deals: state.deals.map(d =>
        d.id === dealId ? { ...d, stage: newStage } : d
      )
    }))
  },

  // Notifications
  notifications: [...NOTIFICATIONS],

  markAllRead: () => {
    set(state => ({
      notifications: state.notifications.map(n => ({ ...n, read: true }))
    }))
  },

  markRead: (id) => {
    set(state => ({
      notifications: state.notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      )
    }))
  },

  addNotification: (notif) => {
    const newNotif = {
      id: 'N-' + Date.now(),
      time: 'Just now',
      read: false,
      ...notif,
    }
    set(state => ({ notifications: [newNotif, ...state.notifications] }))
  },

  // Guest Leads state
  leads: [...GUEST_LEADS],

  addLead: (lead) => {
    set(state => ({ leads: [lead, ...state.leads] }))
  },

  // Registrations state - For pending member approvals
  registrations: [],
  isLoadingRegistrations: false,
  registrationsError: null,

  // Fetch pending registrations from API
  fetchPendingRegistrations: async (token) => {
    try {
      set({ isLoadingRegistrations: true, registrationsError: null })
      const response = await fetch(`${API_URL}/api/protected/admin/pending-users`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch pending registrations')
      }
      
      const data = await response.json()
      const mappedRegs = (data.users || []).map(u => ({
        id: u.id,
        firstName: u.first_name,
        lastName: u.last_name,
        companyName: u.company_name,
        vatNumber: u.vat_number,
        email: u.email,
        country: u.country,
        mobile: u.mobile,
        industry: u.industry,
        appliedOn: u.created_at?.split('T')[0],
        status: u.status === 'pending' ? 'pending' : 'approved',
        contactPerson: u.full_name,
        role: u.role || 'member',
      }))
      
      set({ registrations: mappedRegs, isLoadingRegistrations: false })
      return mappedRegs
    } catch (error) {
      console.error('Error fetching pending registrations:', error)
      set({ registrationsError: error.message, isLoadingRegistrations: false })
      return []
    }
  },

  // Approve a user registration via API
  approveUser: async (userId, token) => {
    try {
      const response = await fetch(`${API_URL}/api/protected/admin/approve-user/${userId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to approve user')
      }
      
      const data = await response.json()
      // Remove approved user from registrations
      set(state => ({
        registrations: state.registrations.filter(reg => reg.id !== userId)
      }))
      
      return { success: true, user: data.user }
    } catch (error) {
      console.error('Error approving user:', error)
      return { success: false, error: error.message }
    }
  },

  // Registrations state - For pending member approvals
  registrations: [],

  addRegistration: (regData) => {
    const newId = 'REG-' + (1000 + get().registrations.length + 1)
    const newReg = {
      id: newId,
      firstName: regData.firstName,
      lastName: regData.lastName,
      companyName: regData.company,
      vatNumber: regData.vat,
      email: regData.email,
      country: regData.country,
      mobile: regData.phone,
      industry: regData.industry,
      appliedOn: new Date().toISOString().split('T')[0],
      status: 'pending', // pending, approved, rejected
      hasVatDoc: true,
      contactPerson: `${regData.firstName} ${regData.lastName}`,
      role: 'Both', // Default to both, can be changed by admin
      rejectionReason: null,
      approvedOn: null,
      temporaryPassword: null,
      temporaryUsername: null,
    }
    set(state => ({ registrations: [newReg, ...state.registrations] }))
    return newId
  },

  updateRegistrationStatus: (regId, status, extra = {}) => {
    set(state => ({
      registrations: state.registrations.map(reg =>
        reg.id === regId 
          ? { 
              ...reg, 
              status,
              approvedOn: status === 'approved' ? new Date().toISOString().split('T')[0] : reg.approvedOn,
              temporaryPassword: status === 'approved' ? `TEMP-${Math.random().toString(36).substr(2, 9).toUpperCase()}` : reg.temporaryPassword,
              temporaryUsername: status === 'approved' ? reg.vatNumber : reg.temporaryUsername,
              ...extra 
            }
          : reg
      )
    }))
  },
}),
    {
      name: 'warex-app',
    }
  )
)
