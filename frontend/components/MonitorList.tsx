'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Trash2, RefreshCw, Edit2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

interface Monitor {
  _id: string
  name: string
  url: string
  method: string
  status: string
  responseTime: number
  uptime: number
}

interface MonitorListProps {
  monitors: Monitor[]
  onRefresh: () => void
}

export default function MonitorList({ monitors, onRefresh }: MonitorListProps) {
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this monitor?')) return

    setDeleting(id)
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${apiUrl}/api/monitor/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        onRefresh()
      }
    } catch (error) {
      console.error('Failed to delete monitor:', error)
    } finally {
      setDeleting(null)
    }
  }

  const getStatusBadge = (status: string) => {
    const isOnline = status === 'up'
    return (
      <span
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
          isOnline
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-600' : 'bg-red-600'}`}></span>
        {isOnline ? 'Online' : 'Offline'}
      </span>
    )
  }

  if (monitors.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <p className="text-gray-600">No monitors yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-900">Monitors</h3>
        <button
          onClick={onRefresh}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors text-sm"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">URL</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Response Time</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Uptime</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {monitors.map((monitor) => (
              <tr key={monitor._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <Link
                    href={`/monitors/${monitor._id}`}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    {monitor.name}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-600">
                    {monitor.url}
                  </code>
                </td>
                <td className="px-6 py-4">{getStatusBadge(monitor.status)}</td>
                <td className="px-6 py-4 text-gray-900 font-medium">{monitor.responseTime}ms</td>
                <td className="px-6 py-4 text-gray-900 font-medium">{monitor.uptime}%</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/monitors/${monitor._id}/edit`}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </Link>
                    <button
                      onClick={() => handleDelete(monitor._id)}
                      disabled={deleting === monitor._id}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
