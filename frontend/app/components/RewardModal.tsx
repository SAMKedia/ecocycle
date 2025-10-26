'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Gift, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { RewardsAPI } from '../lib/api'

interface RewardModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function RewardModal({ isOpen, onClose }: RewardModalProps) {
  const router = useRouter()
  const [rewards, setRewards] = useState<any[]>([])
  const [userPoints, setUserPoints] = useState(0)
  const [loading, setLoading] = useState(false)
  const [redeeming, setRedeeming] = useState<number | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // Fetch vouchers when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchData()
    }
  }, [isOpen])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [vouchersData, pointsData] = await Promise.all([
        RewardsAPI.getVouchers(),
        RewardsAPI.getMyPoints()
      ])
      setRewards(vouchersData)
      setUserPoints(pointsData.points)
    } catch (error) {
      console.error('Failed to fetch rewards:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRedeem = async (voucherId: number, pointsRequired: number) => {
    if (userPoints < pointsRequired) {
      setMessage({ type: 'error', text: 'Insufficient points!' })
      return
    }

    setRedeeming(voucherId)
    setMessage(null)

    try {
      await RewardsAPI.redeemVoucher(voucherId)
      setMessage({ type: 'success', text: 'Voucher redeemed successfully!' })
      setUserPoints(userPoints - pointsRequired)
      
      // Refresh after 2 seconds
      setTimeout(() => {
        router.push('/dashboard/rewards')
        onClose()
      }, 2000)
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'Failed to redeem voucher' })
    } finally {
      setRedeeming(null)
    }
  }

  const handleViewAll = () => {
    router.push('/dashboard/rewards')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-dark-card border border-dark-border rounded-2xl max-w-lg w-full max-h-[80vh] overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-dark-border">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-accent-primary/10 rounded-lg">
                    <Gift className="w-6 h-6 text-accent-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Redeem Rewards</h2>
                    <p className="text-sm text-gray-400">You have {userPoints.toLocaleString()} points</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 hover:bg-dark-hover rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4 max-h-96 overflow-y-auto scrollbar-thin">
                {/* Message */}
                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-center space-x-2 p-3 rounded-lg ${
                      message.type === 'success'
                        ? 'bg-green-500/10 border border-green-500/20'
                        : 'bg-red-500/10 border border-red-500/20'
                    }`}
                  >
                    {message.type === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-400" />
                    )}
                    <span className={`text-sm ${
                      message.type === 'success' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {message.text}
                    </span>
                  </motion.div>
                )}

                {loading ? (
                  <div className="flex justify-center py-8">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full"
                    />
                  </div>
                ) : (
                  <>
                    {rewards.map((reward, index) => (
                      <motion.div
                        key={reward.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-dark-hover rounded-xl border border-dark-border hover:border-accent-primary/30 transition-all group"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-4xl">{reward.icon || '🎁'}</div>
                          <div>
                            <div className="font-semibold text-white group-hover:text-accent-primary transition-colors">
                              {reward.name}
                            </div>
                            <div className="text-sm text-gray-400">{reward.points_required} points</div>
                          </div>
                        </div>
                        <div className="text-right flex items-center gap-3">
                          <div>
                            <div className="text-lg font-bold text-accent-primary">₹{reward.value_inr}</div>
                            {userPoints < reward.points_required && (
                              <div className="text-xs text-red-400">Not enough points</div>
                            )}
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleRedeem(reward.id, reward.points_required)}
                            disabled={userPoints < reward.points_required || redeeming === reward.id}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                              userPoints < reward.points_required || redeeming === reward.id
                                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                : 'bg-accent-primary/10 text-accent-primary hover:bg-accent-primary/20'
                            }`}
                          >
                            {redeeming === reward.id ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-4 h-4 border-2 border-accent-primary border-t-transparent rounded-full"
                              />
                            ) : (
                              'Redeem'
                            )}
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}</>
                )}
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-dark-border">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleViewAll}
                  className="btn-primary w-full"
                >
                  View All Rewards
                </motion.button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

