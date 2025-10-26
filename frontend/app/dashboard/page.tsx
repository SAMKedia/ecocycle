'use client'

import { motion } from 'framer-motion'
import { Calendar, Package, TrendingUp, Sparkles, ArrowRight, Leaf, Zap, MapPin, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '../components/Sidebar'
import DashboardCard from '../components/DashboardCard'
import StatCounter from '../components/StatCounter'
import RewardModal from '../components/RewardModal'
import { AuthAPI, PickupAPI, TokenManager } from '../lib/api'

export default function Dashboard() {
  const [isRewardModalOpen, setIsRewardModalOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [pickups, setPickups] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // Fetch user data from API
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Check if token exists
        const token = TokenManager.getToken()
        if (!token) {
          window.location.href = '/login'
          return
        }

        // Fetch current user
        const userData = await AuthAPI.getCurrentUser()
        setUser(userData)

        // Fetch user's pickups
        const pickupsData = await PickupAPI.getMyPickups()
        setPickups(pickupsData)
        
        setLoading(false)
      } catch (error) {
        console.error('Failed to fetch user data:', error)
        // If token is invalid, redirect to login
        TokenManager.removeToken()
        window.location.href = '/login'
      }
    }

    fetchUserData()
  }, [])

  // Logout function
  const logout = async () => {
    try {
      await AuthAPI.logout()
    } catch (error) {
      console.error('Logout error:', error)
    }
    TokenManager.removeToken()
    window.location.href = '/'
  }

  // Show loading while checking authentication and fetching data
  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-dark-bg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-accent-primary border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-gray-400">Loading your dashboard...</p>
        </motion.div>
      </div>
    )
  }

  // Get next pickup (first non-completed pickup)
  const nextPickup = pickups.find(p => p.status !== 'completed' && p.status !== 'cancelled')
  const activePickupsCount = pickups.filter(p => 
    ['pending', 'accepted', 'in_progress'].includes(p.status)
  ).length

  // User data from API
  const userData = {
    name: user.full_name || user.email.split('@')[0] || 'User',
    email: user.email,
    role: user.role || 'user',
    points: user.reward_points || 0,
    totalRecycled: user.total_recycled_kg || 0,
    co2Saved: user.co2_saved_kg || 0,
    itemsRecycled: pickups.filter(p => p.status === 'completed').length,
    activePickups: activePickupsCount,
    nextPickup: nextPickup ? {
      date: nextPickup.preferred_date ? new Date(nextPickup.preferred_date).toLocaleDateString() : 'TBD',
      time: nextPickup.preferred_date ? new Date(nextPickup.preferred_date).toLocaleTimeString() : 'TBD',
      item: nextPickup.description || nextPickup.category,
      status: nextPickup.status.charAt(0).toUpperCase() + nextPickup.status.slice(1)
    } : null
  }

  return (
    <div className="min-h-screen bg-dark-bg flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 md:ml-0">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-30 glass border-b border-dark-border px-4 md:px-8 py-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-white">
                  Welcome back, {userData.name} 👋
                </h1>
                <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary text-xs md:text-sm font-semibold rounded-full border border-accent-primary/20">
                  {userData.role.toUpperCase()} DASHBOARD
                </span>
              </div>
              <p className="text-gray-400 text-sm md:text-base">
                {userData.email} • Track your impact and manage your pickups
              </p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/dashboard/upload')}
                className="hidden md:flex btn-primary items-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>AI Classify</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={logout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/20"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Dashboard Content */}
        <div className="p-4 md:p-8 space-y-8">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Recycled */}
            <DashboardCard delay={0.1}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-2">Total Recycled</p>
                  <div className="text-4xl font-bold text-white mb-1">
                    <StatCounter value={userData.totalRecycled} decimals={1} suffix=" kg" />
                  </div>
                  <p className="text-sm text-accent-primary">+12% this month</p>
                </div>
                <div className="p-3 bg-accent-primary/10 rounded-xl">
                  <Package className="w-6 h-6 text-accent-primary" />
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-xs text-gray-500 mb-2">
                  <span>Progress to 150kg</span>
                  <span>83%</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '83%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="progress-bar-fill"
                  />
                </div>
              </div>
            </DashboardCard>

            {/* CO₂ Saved */}
            <DashboardCard delay={0.2}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-2">CO₂ Saved</p>
                  <div className="text-4xl font-bold gradient-text mb-1">
                    <StatCounter value={userData.co2Saved} decimals={1} suffix=" kg" />
                  </div>
                  <p className="text-sm text-gray-400">≈ 2 trees planted</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 rounded-xl">
                  <Leaf className="w-6 h-6 text-accent-secondary" />
                </div>
              </div>
              
              {/* Impact Visualization */}
              <div className="mt-6 flex items-center space-x-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    className={`w-2 h-8 rounded-full ${
                      i < 3 ? 'bg-accent-secondary' : 'bg-dark-border'
                    }`}
                  />
                ))}
              </div>
            </DashboardCard>

            {/* Reward Points */}
            <DashboardCard delay={0.3}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-2">Reward Points</p>
                  <div className="text-4xl font-bold text-white mb-1">
                    <StatCounter value={userData.points} />
                  </div>
                  <p className="text-sm text-gray-400">255 to next reward</p>
                </div>
                <div className="p-3 bg-accent-tertiary/10 rounded-xl">
                  <Sparkles className="w-6 h-6 text-accent-tertiary" />
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsRewardModalOpen(true)}
                className="mt-6 w-full py-3 bg-gradient-to-r from-accent-primary to-accent-secondary text-dark-bg font-semibold rounded-lg hover:shadow-lg hover:shadow-accent-primary/30 transition-all"
              >
                Redeem Points
              </motion.button>
            </DashboardCard>

            {/* Active Pickups */}
            <DashboardCard delay={0.4}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-2">Active Pickups</p>
                  <div className="text-4xl font-bold text-white mb-1">
                    <StatCounter value={userData.activePickups} />
                  </div>
                  <p className="text-sm text-accent-secondary">{userData.itemsRecycled} items total</p>
                </div>
                <div className="p-3 bg-accent-secondary/10 rounded-xl">
                  <Calendar className="w-6 h-6 text-accent-secondary" />
                </div>
              </div>
              
              {/* Mini Chart */}
              <div className="mt-6 flex items-end space-x-2 h-12">
                {[3, 5, 4, 6, 3, 7, 5].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height * 10}%` }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex-1 bg-accent-secondary/30 rounded-t hover:bg-accent-secondary/50 transition-colors"
                  />
                ))}
              </div>
            </DashboardCard>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Next Pickup Card */}
            <DashboardCard delay={0.5} className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-accent-primary" />
                  My Next Pickup
                </h2>
                <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary text-sm font-semibold rounded-full">
                  {userData.nextPickup.status}
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-dark-hover rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-accent-primary/10 rounded-lg">
                      <Package className="w-6 h-6 text-accent-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{userData.nextPickup.item}</div>
                      <div className="text-sm text-gray-400">
                        {userData.nextPickup.date} at {userData.nextPickup.time}
                      </div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05, x: 5 }}
                    onClick={() => router.push('/dashboard/pickups')}
                    className="text-accent-primary hover:text-accent-primary/80 font-semibold flex items-center"
                  >
                    Track
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </motion.button>
                </div>

                {/* Map Preview Placeholder */}
                <div className="relative h-48 bg-dark-hover rounded-xl overflow-hidden group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-accent-primary/30 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">Route Preview</p>
                    </div>
                  </div>
                  {/* Animated Overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 to-accent-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-dark-hover text-white font-medium rounded-lg hover:bg-dark-border transition-colors"
                  >
                    Reschedule
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-accent-primary/10 text-accent-primary font-medium rounded-lg hover:bg-accent-primary/20 transition-colors"
                  >
                    Contact Collector
                  </motion.button>
                </div>
              </div>
            </DashboardCard>

            {/* Schedule New Pickup CTA */}
            <DashboardCard delay={0.6} hover={false}>
              <div className="relative h-full min-h-[400px] flex flex-col">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 rounded-xl" />
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-1/4 right-1/4 w-32 h-32 bg-accent-primary/20 rounded-full blur-3xl"
                />

                <div className="relative z-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex p-3 bg-accent-primary/10 rounded-xl mb-4">
                      <Zap className="w-8 h-8 text-accent-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      Ready to Recycle?
                    </h3>
                    <p className="text-gray-400 mb-6">
                      Schedule a new pickup and earn more points. Our AI will help identify your e-waste items instantly.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 255, 136, 0.3)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push('/dashboard/pickup')}
                      className="w-full btn-primary flex items-center justify-center space-x-2 animate-glow"
                    >
                      <Calendar className="w-5 h-5" />
                      <span>Schedule Pickup</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => router.push('/dashboard/upload')}
                      className="w-full btn-secondary"
                    >
                      Try AI Classification
                    </motion.button>
                  </div>
                </div>
              </div>
            </DashboardCard>
          </div>

          {/* Recent Activity */}
          <DashboardCard delay={0.7}>
            <h2 className="text-xl font-bold text-white mb-6 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-accent-primary" />
              Recent Activity
            </h2>
            
            <div className="space-y-3">
              {[
                { icon: '📱', title: 'Smartphone Recycled', date: '2 days ago', points: '+150', color: 'text-green-400' },
                { icon: '🎁', title: 'Amazon Voucher Redeemed', date: '5 days ago', points: '-500', color: 'text-red-400' },
                { icon: '💻', title: 'Laptop Scheduled', date: '1 week ago', points: '+200', color: 'text-green-400' },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center justify-between p-4 bg-dark-hover rounded-lg hover:bg-dark-border transition-colors cursor-pointer group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{activity.icon}</div>
                    <div>
                      <div className="font-medium text-white group-hover:text-accent-primary transition-colors">
                        {activity.title}
                      </div>
                      <div className="text-sm text-gray-500">{activity.date}</div>
                    </div>
                  </div>
                  <div className={`font-bold ${activity.color}`}>{activity.points} pts</div>
                </motion.div>
              ))}
            </div>
          </DashboardCard>

          {/* Impact Highlight */}
          <DashboardCard delay={0.8} hover={false}>
            <div className="text-center py-8">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-4"
              >
                <Sparkles className="w-16 h-16 text-accent-primary" />
              </motion.div>
              <h3 className="text-3xl font-bold gradient-text mb-2">
                🎉 You've saved 42.3 kg of CO₂!
              </h3>
              <p className="text-gray-400 text-lg">
                That's equivalent to planting <span className="text-accent-primary font-semibold">2 trees</span> or driving <span className="text-accent-primary font-semibold">185 km less</span>
              </p>
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Reward Modal */}
      <RewardModal isOpen={isRewardModalOpen} onClose={() => setIsRewardModalOpen(false)} />
    </div>
  )
}

