'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Users, Package, TrendingUp, DollarSign, Leaf, Activity, ArrowLeft } from 'lucide-react'
import { TokenManager, AdminAPI, AuthAPI } from '../../lib/api'

export default function AdminDashboard() {
  const [timeframe, setTimeframe] = useState('month')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalUsers: 15248,
    activeRecyclers: 342,
    totalPickups: 8945,
    totalRevenue: 2847560,
    co2Saved: 89500,
    materialsRecovered: 1245000
  })

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = TokenManager.getToken()
        if (!token) {
          window.location.href = '/login'
          return
        }

        const user = await AuthAPI.getCurrentUser()
        if (user.role !== 'admin') {
          window.location.href = '/dashboard'
          return
        }

        // Fetch admin stats (uncomment when API is ready)
        // const dashboardStats = await AdminAPI.getDashboardStats()
        // setStats(dashboardStats)
        
        setLoading(false)
      } catch (error) {
        console.error('Auth error:', error)
        TokenManager.removeToken()
        window.location.href = '/login'
      }
    }

    checkAuth()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-dark-bg">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-accent-primary border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Navigation */}
      <nav className="bg-dark-card border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold gradient-text flex items-center space-x-2">
              <Leaf className="w-8 h-8" />
              <span>EcoCycle Admin</span>
            </Link>
            <Link href="/dashboard" className="text-gray-400 hover:text-accent-primary transition-colors flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-xl text-gray-400">Platform Overview & Analytics</p>
          </div>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="input"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="year">Last Year</option>
          </select>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card bg-gradient-to-br from-accent-primary to-green-600 text-white p-6"
          >
            <Users className="w-8 h-8 mb-2 opacity-90" />
            <div className="text-sm opacity-90 mb-1">Total Users</div>
            <div className="text-4xl font-bold mb-2">{stats.totalUsers.toLocaleString()}</div>
            <div className="text-sm opacity-90">+12% from last month</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6"
          >
            <Activity className="w-8 h-8 mb-2 opacity-90" />
            <div className="text-sm opacity-90 mb-1">Active Recyclers</div>
            <div className="text-4xl font-bold mb-2">{stats.activeRecyclers}</div>
            <div className="text-sm opacity-90">+8% from last month</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="card bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6"
          >
            <Package className="w-8 h-8 mb-2 opacity-90" />
            <div className="text-sm opacity-90 mb-1">Total Pickups</div>
            <div className="text-4xl font-bold mb-2">{stats.totalPickups.toLocaleString()}</div>
            <div className="text-sm opacity-90">+15% from last month</div>
          </motion.div>
        </div>

        {/* Revenue & Impact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="card p-6"
          >
            <div className="flex items-center space-x-2 mb-6">
              <DollarSign className="w-6 h-6 text-accent-primary" />
              <h2 className="text-2xl font-bold text-white">Revenue Analytics</h2>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Total Revenue</span>
                  <span className="font-bold text-accent-primary">₹{stats.totalRevenue.toLocaleString()}</span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-2">
                  <div className="bg-accent-primary h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Commission Earned</span>
                  <span className="font-bold text-blue-400">₹{(stats.totalRevenue * 0.15).toLocaleString()}</span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '60%'}}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Recycler Payouts</span>
                  <span className="font-bold text-purple-400">₹{(stats.totalRevenue * 0.65).toLocaleString()}</span>
                </div>
                <div className="w-full bg-dark-bg rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card p-6"
          >
            <div className="flex items-center space-x-2 mb-6">
              <Leaf className="w-6 h-6 text-accent-primary" />
              <h2 className="text-2xl font-bold text-white">Environmental Impact</h2>
            </div>
            <div className="space-y-4">
              <div className="text-center bg-accent-primary/10 border border-accent-primary/20 p-4 rounded-lg">
                <div className="text-3xl font-bold text-accent-primary mb-1">{stats.co2Saved.toLocaleString()} kg</div>
                <div className="text-sm text-gray-400">CO₂ Emissions Prevented</div>
              </div>
              <div className="text-center bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-400 mb-1">{(stats.materialsRecovered/1000).toFixed(1)}M kg</div>
                <div className="text-sm text-gray-400">Materials Recovered</div>
              </div>
              <div className="text-center bg-purple-500/10 border border-purple-500/20 p-4 rounded-lg">
                <div className="text-3xl font-bold text-purple-400 mb-1">45,230</div>
                <div className="text-sm text-gray-400">Trees Equivalent Saved</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* E-Waste Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card p-6 mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">E-Waste by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
              <div className="text-3xl mb-2">💻</div>
              <div className="font-bold text-2xl text-white mb-1">2,845</div>
              <div className="text-sm text-gray-400">Computers</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
              <div className="text-3xl mb-2">📱</div>
              <div className="font-bold text-2xl text-white mb-1">4,123</div>
              <div className="text-sm text-gray-400">Smartphones</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
              <div className="text-3xl mb-2">📺</div>
              <div className="font-bold text-2xl text-white mb-1">1,456</div>
              <div className="text-sm text-gray-400">TVs</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg hover:bg-dark-border transition-colors">
              <div className="text-3xl mb-2">🔋</div>
              <div className="font-bold text-2xl text-white mb-1">521</div>
              <div className="text-sm text-gray-400">Batteries</div>
            </div>
          </div>
        </motion.div>

        {/* Recent Pickups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Recent Pickups</h2>
            <div className="space-y-4">
              {[
                { id: 'PKP-3421', user: 'Rahul Sharma', item: 'Laptop', status: 'Completed', recycler: 'GreenTech Recyclers' },
                { id: 'PKP-3420', user: 'Priya Mehta', item: 'Smartphone', status: 'In Progress', recycler: 'EcoWaste Solutions' },
                { id: 'PKP-3419', user: 'Amit Kumar', item: 'TV', status: 'Scheduled', recycler: 'Pending Assignment' },
                { id: 'PKP-3418', user: 'Neha Singh', item: 'Batteries', status: 'Completed', recycler: 'Battery Recyclers Inc' },
              ].map((pickup, i) => (
                <div key={i} className="border-b border-dark-border pb-4 last:border-b-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-semibold text-white">{pickup.id}</div>
                      <div className="text-sm text-gray-400">{pickup.user} • {pickup.item}</div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      pickup.status === 'Completed' ? 'bg-accent-primary/20 text-accent-primary' :
                      pickup.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {pickup.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">{pickup.recycler}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="card p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Top Recyclers</h2>
            <div className="space-y-4">
              {[
                { name: 'GreenTech Recyclers', pickups: 245, rating: 4.8, revenue: 145000 },
                { name: 'EcoWaste Solutions', pickups: 198, rating: 4.9, revenue: 132000 },
                { name: 'Battery Recyclers Inc', pickups: 167, rating: 4.7, revenue: 98000 },
                { name: 'Tech Waste Pro', pickups: 142, rating: 4.6, revenue: 87000 },
              ].map((recycler, i) => (
                <div key={i} className="border-b border-dark-border pb-4 last:border-b-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="font-semibold text-white">{recycler.name}</div>
                      <div className="text-sm text-gray-400">{recycler.pickups} pickups • ⭐ {recycler.rating}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-accent-primary">₹{recycler.revenue.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">Revenue</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="card p-6"
        >
          <h2 className="text-2xl font-bold text-white mb-6">System Health</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-accent-primary text-4xl mb-2">✅</div>
              <div className="font-bold text-white">API Status</div>
              <div className="text-sm text-gray-400">Operational</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-accent-primary text-4xl mb-2">✅</div>
              <div className="font-bold text-white">Database</div>
              <div className="text-sm text-gray-400">Healthy</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-accent-primary text-4xl mb-2">✅</div>
              <div className="font-bold text-white">AI Services</div>
              <div className="text-sm text-gray-400">Active</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-accent-primary text-4xl mb-2">✅</div>
              <div className="font-bold text-white">Payment Gateway</div>
              <div className="text-sm text-gray-400">Online</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
