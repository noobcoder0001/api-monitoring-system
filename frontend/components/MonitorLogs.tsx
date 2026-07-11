'use client'

import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'

interface LogEntry {
  _id: string
  monitorId: string
  status: string
  responseTime: number
  statusCode: number
  timestamp: string
  error?: string
}

interface MonitorLogsProps {
  monitorId: string
}

export default function MonitorLogs({ monitorId }: MonitorLogsProps) {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLogs()
    const interval = setInterval(fetchLogs, 30000)
    return () => clearInterval(interval)
  }, [monitorId])

  const fetchLogs = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${apiUrl}/api/monitor/${monitorId}/logs`)
      const data = await response.json()
      setLogs(data.slice(0, 10)) // Show last 10 logs
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch logs:', error)
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const isSuccess = status === 'up'
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
          isSuccess
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}
      >
        {isSuccess ? '✓' : '✗'} {status}
      </span>
    )
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString()
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Loading logs...</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-900">Recent Logs</h3>
        <button
          onClick={fetchLogs}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {logs.length === 0 ? (
        <p className="text-gray-600">No logs yet</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {logs.map((log) => (
            <div
              key={log._id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {getStatusBadge(log.status)}
                  <span className="text-xs text-gray-600">
                    {log.statusCode}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{formatDate(log.timestamp)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">
                  {log.responseTime}ms
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
