'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Calendar, MapPin, Phone, Package, CheckCircle2 } from 'lucide-react'

export default function PickupPage() {
  const [formData, setFormData] = useState({
    itemType: '',
    quantity: '1',
    description: '',
    address: '',
    city: '',
    pincode: '',
    phone: '',
    preferredDate: '',
    preferredTime: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-dark-bg">
        <nav className="bg-dark-card border-b border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/dashboard" className="text-2xl font-bold gradient-text">♻️ EcoCycle</Link>
            </div>
          </div>
        </nav>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <CheckCircle2 className="w-24 h-24 text-accent-primary mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-bold text-white mb-4">Pickup Scheduled Successfully!</h2>
            <p className="text-xl text-gray-400 mb-8">
              Your pickup request has been confirmed. A collector will arrive at your location on{' '}
              <strong className="text-accent-primary">{formData.preferredDate}</strong> at <strong className="text-accent-primary">{formData.preferredTime}</strong>.
            </p>
            
            <div className="bg-dark-bg border border-dark-border p-6 rounded-lg mb-8">
              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <div className="text-sm text-gray-400">Confirmation ID</div>
                  <div className="font-bold text-lg text-white">PKP-{Math.floor(Math.random() * 10000)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Estimated Points</div>
                  <div className="font-bold text-lg text-accent-primary">150-200 pts</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Item Type</div>
                  <div className="font-bold text-white">{formData.itemType}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Quantity</div>
                  <div className="font-bold text-white">{formData.quantity} item(s)</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/dashboard" className="block btn-primary">
                Back to Dashboard
              </Link>
              <button onClick={() => setSubmitted(false)} className="block w-full bg-dark-bg hover:bg-dark-border text-accent-primary font-semibold py-3 px-6 rounded-lg border-2 border-accent-primary transition-colors">
                Schedule Another Pickup
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <nav className="bg-dark-card border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold gradient-text">♻️ EcoCycle</Link>
            <Link href="/dashboard" className="text-gray-400 hover:text-accent-primary transition-colors flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Schedule E-Waste Pickup</h1>
          <p className="text-xl text-gray-400">Tell us what you want to recycle and we'll collect it from your doorstep</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2"
          >
            <form onSubmit={handleSubmit} className="card p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  E-Waste Item Type *
                </label>
                <select
                  value={formData.itemType}
                  onChange={(e) => setFormData({...formData, itemType: e.target.value})}
                  className="input"
                  required
                >
                  <option value="">Select item type</option>
                  <option value="Laptop/Computer">💻 Laptop/Computer</option>
                  <option value="Smartphone/Tablet">📱 Smartphone/Tablet</option>
                  <option value="Television">📺 Television</option>
                  <option value="Refrigerator">❄️ Refrigerator</option>
                  <option value="Washing Machine">🌀 Washing Machine</option>
                  <option value="Air Conditioner">❄️ Air Conditioner</option>
                  <option value="Batteries">🔋 Batteries</option>
                  <option value="Cables & Accessories">🔌 Cables & Accessories</option>
                  <option value="Other Electronics">📦 Other Electronics</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="input"
                    placeholder="9876543210"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Item Description (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="input"
                  rows={3}
                  placeholder="e.g., Working condition, any damage, accessories included..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Pickup Address *
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="input"
                  rows={2}
                  placeholder="House/Flat No., Street Name"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="input"
                    placeholder="Mumbai"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                    className="input"
                    placeholder="400001"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Preferred Time *
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                    className="input"
                    required
                  >
                    <option value="">Select time</option>
                    <option value="9:00 AM - 12:00 PM">9:00 AM - 12:00 PM</option>
                    <option value="12:00 PM - 3:00 PM">12:00 PM - 3:00 PM</option>
                    <option value="3:00 PM - 6:00 PM">3:00 PM - 6:00 PM</option>
                  </select>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full"
              >
                Schedule Pickup
              </motion.button>
            </form>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-6"
            >
              <h3 className="font-bold text-lg text-white mb-4">What Happens Next?</h3>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="flex">
                  <div className="bg-accent-primary/20 text-accent-primary rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">1</div>
                  <div>
                    <div className="font-semibold text-white">Confirmation</div>
                    <div>You'll receive instant confirmation</div>
                  </div>
                </div>
                <div className="flex">
                  <div className="bg-accent-primary/20 text-accent-primary rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">2</div>
                  <div>
                    <div className="font-semibold text-white">Collection</div>
                    <div>Collector arrives at scheduled time</div>
                  </div>
                </div>
                <div className="flex">
                  <div className="bg-accent-primary/20 text-accent-primary rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">3</div>
                  <div>
                    <div className="font-semibold text-white">Verification</div>
                    <div>Item inspected and valued</div>
                  </div>
                </div>
                <div className="flex">
                  <div className="bg-accent-primary/20 text-accent-primary rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3 flex-shrink-0">4</div>
                  <div>
                    <div className="font-semibold text-white">Rewards</div>
                    <div>Points credited to your account</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="card bg-gradient-to-br from-accent-primary to-blue-600 p-6"
            >
              <h3 className="font-bold text-lg text-white mb-2">💡 Quick Tip</h3>
              <p className="text-sm text-white/90">
                Clean and package items properly to maximize value and earn bonus points!
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card bg-gradient-to-br from-purple-600 to-pink-600 p-6"
            >
              <h3 className="font-bold text-lg text-white mb-2">🎁 Estimated Rewards</h3>
              <div className="text-3xl font-bold text-white mb-1">150-200 pts</div>
              <div className="text-sm text-white/80">Based on selected item type</div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
