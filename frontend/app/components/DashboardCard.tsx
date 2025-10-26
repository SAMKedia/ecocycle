'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface DashboardCardProps {
  children: ReactNode
  className?: string
  delay?: number
  hover?: boolean
}

export default function DashboardCard({ 
  children, 
  className = '', 
  delay = 0,
  hover = true 
}: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={hover ? { y: -5, boxShadow: '0 20px 40px rgba(0, 255, 136, 0.1)' } : {}}
      className={`card ${className}`}
    >
      {children}
    </motion.div>
  )
}

