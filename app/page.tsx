'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [stats, setStats] = useState({
    users: 12453,
    revenue: 48392,
    orders: 3847,
    growth: 23.5
  })

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setStats(prev => ({
        users: prev.users + Math.floor(Math.random() * 10),
        revenue: prev.revenue + Math.floor(Math.random() * 100),
        orders: prev.orders + Math.floor(Math.random() * 5),
        growth: 23.5 + (Math.random() * 2 - 1)
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const StatCard = ({ title, value, prefix = '', suffix = '', trend }: any) => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2">{title}</h3>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </p>
      {trend && (
        <span className="text-green-500 text-sm font-medium flex items-center">
          ↗ {trend}% increase
        </span>
      )}
    </div>
  )

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 p-8">
      <div className={`max-w-7xl mx-auto transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        {/* Header */}
        <div className="mb-12 animate-slide-up">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Real-time insights and performance metrics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard title="Total Users" value={stats.users} trend={12.3} />
          <StatCard title="Revenue" value={stats.revenue} prefix="$" trend={18.7} />
          <StatCard title="Orders" value={stats.orders} trend={8.2} />
          <StatCard title="Growth Rate" value={stats.growth.toFixed(1)} suffix="%" />
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Real-Time Updates</h2>
            <p className="text-blue-100 mb-4">
              Watch your metrics update live as your business grows. Stay ahead with instant insights.
            </p>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm">Live</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Advanced Analytics</h2>
            <p className="text-purple-100 mb-4">
              Dive deep into your data with powerful analytics tools and visualizations.
            </p>
            <button className="bg-white text-purple-600 px-6 py-2 rounded-lg font-medium hover:bg-purple-50 transition-colors">
              Explore Now
            </button>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {['New order from John Doe - $299', 'User signup: jane@example.com', 'Payment received - $1,250', 'New product review posted'].map((activity, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700 dark:text-gray-300">{activity}</span>
                <span className="ml-auto text-sm text-gray-500">Just now</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p>Built with Next.js & Tailwind CSS • Deployed on Vercel</p>
        </div>
      </div>
    </main>
  )
}

