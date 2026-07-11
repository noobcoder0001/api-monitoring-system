'use client'

import { Server, Zap, Clock, TrendingUp } from 'lucide-react'

interface Monitor {
  _id: string
  name: string
  url: string
  method: string
  status: string
  responseTime: number
  uptime: number
}

interface MonitorDetailsProps {
  monitor: Monitor
}

export default function MonitorDetails({ monitor }: MonitorDetailsProps) {
  const isOnline = monitor.status === 'up'

  const details = [
    {
      icon: <Server className="w-5 h-5" />,
      label: 'Method',
      value: monitor.method,
      color: 'text-blue-600',
    },
    {
      icon: <Zap className="w-5 h-5" />,
      label: 'Response Time',
      value: `${monitor.responseTime}ms`,
      color: 'text-yellow-600',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      label: 'Uptime',
      value: `${monitor.uptime}%`,
      color: 'text-green-600',
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">Details</h3>
        <div className="flex items-center gap-3 mb-4">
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
        </div>
      </div>

      <div className="space-y-4">
        {details.map((detail, index) => (
          <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-b-0">
            <span className={`${detail.color} mt-1`}>{detail.icon}</span>
            <div>
              <p className="text-sm text-gray-600">{detail.label}</p>
              <p className="text-lg font-bold text-gray-900">{detail.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-2">URL</h4>
        <code className="block text-xs bg-gray-100 p-3 rounded text-gray-600 break-all">
          {monitor.url}
        </code>
      </div>
    </div>
  )
}
