'use client'

import { motion } from 'framer-motion'
import { Home, Package, Gift, User, Leaf, Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const menuItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: Package, label: 'My Pickups', href: '/dashboard/pickups' },
  { icon: Gift, label: 'Rewards', href: '/dashboard/rewards' },
  { icon: User, label: 'Profile', href: '/dashboard/profile' },
]

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [userName, setUserName] = useState('User')
  const [userPoints, setUserPoints] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const { AuthAPI } = await import('../lib/api')
        const userData = await AuthAPI.getCurrentUser()
        setUserName(userData.full_name || userData.email?.split('@')[0] || 'User')
        setUserPoints(userData.reward_points || 0)
      } catch (error) {
        console.error('Failed to fetch user data:', error)
        // Fallback to default values
        setUserName('User')
        setUserPoints(0)
      }
    }

    fetchUserData()
  }, [])

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-dark-card border border-dark-border text-gray-300 hover:text-accent-primary transition-colors"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        className="fixed left-0 top-0 h-screen w-64 bg-dark-card border-r border-dark-border z-40 md:translate-x-0 md:static flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-dark-border">
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Leaf className="w-8 h-8 text-accent-primary" />
            </motion.div>
            <span className="text-xl font-bold gradient-text">EcoCycle</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-accent-primary/10 text-accent-primary'
                      : 'text-gray-400 hover:text-white hover:bg-dark-hover'
                  }`}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-accent-primary rounded-r-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-accent-primary' : ''}`} />
                  <span className="font-medium">{item.label}</span>
                  
                  {/* Hover Glow */}
                  <motion.div
                    className="absolute inset-0 bg-accent-primary/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    whileHover={{ scale: 1.02 }}
                  />
                </Link>
              </motion.div>
            )
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-dark-border">
          <div className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-dark-hover">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center font-bold text-dark-bg uppercase">
              {userName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate capitalize">{userName}</div>
              <div className="text-xs text-gray-500">{userPoints.toLocaleString()} points</div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

