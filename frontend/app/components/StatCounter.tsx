'use client'

import { motion, useInView, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface StatCounterProps {
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
  duration?: number
}

export default function StatCounter({ 
  value, 
  suffix = '', 
  prefix = '',
  decimals = 0,
  duration = 2 
}: StatCounterProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const motionValue = useSpring(0, { 
    stiffness: 50, 
    damping: 20,
    duration: duration * 1000 
  })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  const displayValue = useTransform(motionValue, (latest) => {
    return `${prefix}${latest.toFixed(decimals)}${suffix}`
  })

  return (
    <motion.span ref={ref}>
      {displayValue}
    </motion.span>
  )
}

