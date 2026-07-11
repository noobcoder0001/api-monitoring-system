'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface Monitor {
  _id: string
  name: string
  responseTime: number
  uptime: number
}

interface StatisticsChartProps {
  monitors: Monitor[]
}

export default function StatisticsChart({ monitors }: StatisticsChartProps) {
  const data = monitors.map((monitor, index) => ({
    name: monitor.name.substring(0, 10),
    responseTime: monitor.responseTime,
    uptime: monitor.uptime,
  }))

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Response Time & Uptime</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="responseTime"
            stroke="#3b82f6"
            name="Response Time (ms)"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="uptime"
            stroke="#10b981"
            name="Uptime (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
