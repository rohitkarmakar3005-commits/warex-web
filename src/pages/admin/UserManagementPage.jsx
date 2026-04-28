import { useState } from 'react'
import DataTable from '../../components/ui/DataTable'
import { motion } from 'framer-motion'
import { Button } from '../../components/ui/FormComponents'
import toast from 'react-hot-toast'

const mockUsers = [
  { id: 'USR-001', initials: 'RS', email: 'buyer@...demo', role: 'Buyer', plan: 'Pro', status: 'Active', joinedDate: '2024-03-15' },
  { id: 'USR-002', initials: 'AT', email: 'seller@...demo', role: 'Seller', plan: 'Pro', status: 'Active', joinedDate: '2024-01-10' },
  { id: 'USR-003', initials: 'PK', email: 'user3@...demo', role: 'Buyer', plan: 'Basic', status: 'Active', joinedDate: '2024-04-20' },
  { id: 'USR-004', initials: 'NM', email: 'user4@...demo', role: 'Seller', plan: 'Enterprise', status: 'Suspended', joinedDate: '2023-12-05' },
  { id: 'USR-005', initials: 'SG', email: 'user5@...demo', role: 'Buyer', plan: 'Pro', status: 'Active', joinedDate: '2024-02-14' },
]

export default function UserManagementPage() {
  const [users, setUsers] = useState(mockUsers)

  const handleSuspend = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u))
    const user = users.find(u => u.id === id)
    toast.success(`User ${user.status === 'Active' ? 'suspended' : 'activated'}`)
  }

  const columns = [
    { key: 'initials', label: 'Member', sortable: true, render: (row) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-purple-100 border border-purple-300 rounded-full flex items-center justify-center text-[#4A3A5C] font-bold text-sm">
          {row.initials}
        </div>
        <div>
          <p className="font-mono text-[#1A1A1A] text-sm">{row.id}</p>
          <p className="text-xs text-[#666666]">{row.email}</p>
        </div>
      </div>
    )},
    { key: 'role', label: 'Role', sortable: true, render: (row) => <span className="text-[#1A1A1A]">{row.role}</span> },
    { key: 'plan', label: 'Plan', sortable: true, render: (row) => <span className="text-[#1A1A1A]">{row.plan}</span> },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (row) => (
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${
          row.status === 'Active'
            ? 'bg-[#F3F1F7] text-[#4A3A5C] border-[#E5E5E5]'
            : 'bg-[#F3F1F7] text-[#4A3A5C] border-[#E5E5E5]'
        }`}>
          {row.status}
        </span>
      )
    },
    { key: 'joinedDate', label: 'Joined', sortable: true, render: (row) => <span className="text-[#1A1A1A]">{row.joinedDate}</span> },
  ]

  const actions = (row) => [
    {
      label: row.status === 'Active' ? 'Suspend' : 'Activate',
      onClick: () => handleSuspend(row.id),
      className: row.status === 'Active'
        ? 'bg-[#F3F1F7] hover:bg-[#E8E3F0] text-[#4A3A5C] border border-[#E5E5E5]'
        : 'bg-[#F3F1F7] hover:bg-[#E8E3F0] text-[#4A3A5C] border border-[#E5E5E5]',
    }
  ]

  const handleSearch = (data, term) => {
    return data.filter(item =>
      item.initials.toLowerCase().includes(term.toLowerCase()) ||
      item.email.toLowerCase().includes(term.toLowerCase()) ||
      item.id.toLowerCase().includes(term.toLowerCase())
    )
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">User Management</h1>
        <p className="text-[#666666]">Manage platform members and their accounts</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Members', value: 247, color: 'purple' },
          { label: 'Active', value: 245, color: 'green' },
          { label: 'Suspended', value: 2, color: 'red' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-gradient-to-br from-[#F3F1F7] to-[#F3F1F7] border border-[#E5E5E5] rounded-lg p-4 shadow-sm hover:shadow-md transition`}
          >
            <p className="text-[#666666] text-sm">{stat.label}</p>
            <p className={`text-2xl font-bold text-[#4A3A5C] mt-1`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white border border-[#E5E5E5] rounded-xl p-6 shadow-sm hover:shadow-md transition"
      >
        <DataTable
          columns={columns}
          data={users}
          actions={actions}
          onSearch={handleSearch}
          searchPlaceholder="Search users..."
          pageSize={10}
        />
      </motion.div>
    </div>
  )
}
