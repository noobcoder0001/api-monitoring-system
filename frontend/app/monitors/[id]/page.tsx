'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import MonitorDetails from '@/components/MonitorDetails'
import MonitorLogs from '@/components/MonitorLogs'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface Monitor {
  _id: string
  name: string
  url: string
  method: string
  status: string
  responseTime: number
  uptime: number
}

export default function MonitorDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [monitor, setMonitor] = useState<Monitor | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMonitor()
  }, [id])

  const fetchMonitor = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${apiUrl}/api/monitor/${id}`)
      const data = await response.json()
      setMonitor(data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch monitor:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin inline-block w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full"></div>
          <p className="mt-4 text-gray-600">Loading monitor details...</p>
        </div>
      </div>
    )
  }

  if (!monitor) {
    return (
      <div className="text-center">
        <p className="text-gray-600">Monitor not found</p>
        <Link href="/monitors" className="text-blue-600 hover:underline mt-2">
          Back to Monitors
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Link
        href="/monitors"
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Monitors
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">{monitor.name}</h1>
        <p className="text-gray-600 mt-2">{monitor.url}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <MonitorDetails monitor={monitor} />
        </div>
        <div className="lg:col-span-2">
          <MonitorLogs monitorId={id} />
        </div>
      </div>
    </div>
  )
}
