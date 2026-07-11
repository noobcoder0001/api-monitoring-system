'use client'

import { useState, useEffect } from 'react'
import MonitorForm from '@/components/MonitorForm'
import MonitorList from '@/components/MonitorList'
import { Plus } from 'lucide-react'

interface Monitor {
  _id: string
  name: string
  url: string
  method: string
  status: string
  responseTime: number
  uptime: number
}

export default function MonitorsPage() {
  const [monitors, setMonitors] = useState<Monitor[]>([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMonitors()
  }, [])

  const fetchMonitors = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${apiUrl}/api/monitor`)
      const data = await response.json()
      setMonitors(data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch monitors:', error)
      setLoading(false)
    }
  }

  const handleMonitorCreated = () => {
    fetchMonitors()
    setShowForm(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full"></div>
          <p className="mt-4 text-gray-600">Loading monitors...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Monitors</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Monitor
        </button>
      </div>

      {showForm && <MonitorForm onSuccess={handleMonitorCreated} />}

      <MonitorList monitors={monitors} onRefresh={fetchMonitors} />
    </div>
  )
}
