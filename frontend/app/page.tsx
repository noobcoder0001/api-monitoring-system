'use client'

import { useEffect, useState } from 'react'
import DashboardCard from '@/components/DashboardCard'
import MonitorList from '@/components/MonitorList'
import StatisticsChart from '@/components/StatisticsChart'
import { Activity, AlertCircle, CheckCircle, Server } from 'lucide-react'

interface Monitor {
  _id: string
  name: string
  url: string
  method: string
  status: string
  responseTime: number
  uptime: number
}

export default function Dashboard() {
  const [monitors, setMonitors] = useState<Monitor[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    total: 0,
    online: 0,
    offline: 0,
    avgResponseTime: 0,
  })

  useEffect(() => {
    fetchMonitors()
    const interval = setInterval(fetchMonitors, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchMonitors = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${apiUrl}/api/monitor`)
      const data = await response.json()
      setMonitors(data)
      calculateStats(data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch monitors:', error)
      setLoading(false)
    }
  }

  const calculateStats = (monitorList: Monitor[]) => {
    const total = monitorList.length
    const online = monitorList.filter((m) => m.status === 'up').length
    const offline = total - online
    const avgResponseTime =
      monitorList.reduce((sum, m) => sum + (m.responseTime || 0), 0) / (total || 1)

    setStats({
      total,
      online,
      offline,
      avgResponseTime: Math.round(avgResponseTime),
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">API Monitoring Dashboard</h1>
        <p className="text-gray-600">Last updated: {new Date().toLocaleTimeString()}</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Total Monitors"
          value={stats.total.toString()}
          icon={<Server className="w-6 h-6" />}
          color="bg-blue-500"
        />
        <DashboardCard
          title="Online"
          value={stats.online.toString()}
          icon={<CheckCircle className="w-6 h-6" />}
          color="bg-green-500"
        />
        <DashboardCard
          title="Offline"
          value={stats.offline.toString()}
          icon={<AlertCircle className="w-6 h-6" />}
          color="bg-red-500"
        />
        <DashboardCard
          title="Avg Response"
          value={`${stats.avgResponseTime}ms`}
          icon={<Activity className="w-6 h-6" />}
          color="bg-yellow-500"
        />
      </div>

      {/* Charts and Monitors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StatisticsChart monitors={monitors} />
        </div>
        <div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Status Overview</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Online</span>
                <span className="text-lg font-bold text-green-600">{stats.online}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Offline</span>
                <span className="text-lg font-bold text-red-600">{stats.offline}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${stats.total > 0 ? (stats.online / stats.total) * 100 : 0}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monitor List */}
      <MonitorList monitors={monitors} onRefresh={fetchMonitors} />
    </div>
  )
}
