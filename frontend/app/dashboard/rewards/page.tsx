'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RewardsPage() {
  const [pointsBalance] = useState(1245)
  const [redeemed, setRedeemed] = useState<number | null>(null)

  const vouchers = [
    { id: 1, brand: 'Amazon', value: 500, points: 500, icon: '🛒', color: 'from-orange-500 to-yellow-500' },
    { id: 2, brand: 'Flipkart', value: 500, points: 500, icon: '🛍️', color: 'from-blue-500 to-blue-600' },
    { id: 3, brand: 'Swiggy', value: 200, points: 200, icon: '🍔', color: 'from-orange-600 to-red-500' },
    { id: 4, brand: 'Zomato', value: 200, points: 200, icon: '🍕', color: 'from-red-500 to-pink-500' },
    { id: 5, brand: 'BookMyShow', value: 300, points: 300, icon: '🎬', color: 'from-purple-500 to-pink-500' },
    { id: 6, brand: 'Uber', value: 300, points: 300, icon: '🚗', color: 'from-gray-800 to-black' },
  ]

  const handleRedeem = (voucherId: number) => {
    setRedeemed(voucherId)
    setTimeout(() => setRedeemed(null), 3000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold text-green-600">♻️ EcoCycle</Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">← Back to Dashboard</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Rewards & Vouchers</h1>
          <p className="text-xl text-gray-600">Redeem your points for exciting rewards</p>
        </div>

        {/* Points Balance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-xl shadow-lg p-8">
            <div className="text-sm opacity-90 mb-2">Available Points</div>
            <div className="text-5xl font-bold mb-2">{pointsBalance}</div>
            <div className="text-sm opacity-90">≈ ₹{(pointsBalance * 1).toFixed(0)} value</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-sm text-gray-600 mb-2">Points Earned (This Month)</div>
            <div className="text-4xl font-bold text-green-600 mb-2">425</div>
            <div className="text-sm text-gray-600">+15% from last month</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-sm text-gray-600 mb-2">Total Redeemed</div>
            <div className="text-4xl font-bold text-blue-600 mb-2">2,340</div>
            <div className="text-sm text-gray-600">8 vouchers redeemed</div>
          </div>
        </div>

        {/* Success Message */}
        {redeemed && (
          <div className="bg-green-100 border-l-4 border-green-600 text-green-700 p-4 mb-6 rounded" role="alert">
            <p className="font-bold">Voucher Redeemed Successfully!</p>
            <p>Check your email for the voucher code.</p>
          </div>
        )}

        {/* Available Vouchers */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Vouchers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vouchers.map((voucher) => (
              <div key={voucher.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`bg-gradient-to-br ${voucher.color} text-white p-6 text-center`}>
                  <div className="text-6xl mb-2">{voucher.icon}</div>
                  <div className="text-2xl font-bold">{voucher.brand}</div>
                </div>
                <div className="p-6">
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-gray-900 mb-1">₹{voucher.value}</div>
                    <div className="text-sm text-gray-600">{voucher.points} points required</div>
                  </div>
                  <button
                    onClick={() => handleRedeem(voucher.id)}
                    disabled={pointsBalance < voucher.points}
                    className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors ${
                      pointsBalance >= voucher.points
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {pointsBalance >= voucher.points ? 'Redeem Now' : 'Insufficient Points'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Earn More */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Earn More Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📸</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Upload & Classify</h3>
              <p className="text-gray-600">Use AI classification for 20 bonus points per item</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">♻️</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Regular Recycling</h3>
              <p className="text-gray-600">Recycle 5+ items per month for bonus points</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👥</span>
              </div>
              <h3 className="font-bold text-lg mb-2">Refer Friends</h3>
              <p className="text-gray-600">Get 100 points for each friend who signs up</p>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-lg mr-4">📱</div>
                <div>
                  <div className="font-semibold">Smartphone Recycled</div>
                  <div className="text-sm text-gray-600">2 days ago</div>
                </div>
              </div>
              <div className="text-green-600 font-bold">+150 pts</div>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-lg mr-4">🎁</div>
                <div>
                  <div className="font-semibold">Amazon Voucher Redeemed</div>
                  <div className="text-sm text-gray-600">5 days ago</div>
                </div>
              </div>
              <div className="text-red-600 font-bold">-500 pts</div>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-lg mr-4">💻</div>
                <div>
                  <div className="font-semibold">Laptop Recycled</div>
                  <div className="text-sm text-gray-600">1 week ago</div>
                </div>
              </div>
              <div className="text-green-600 font-bold">+200 pts</div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">🎯</div>
                <div>
                  <div className="font-semibold">Monthly Bonus</div>
                  <div className="text-sm text-gray-600">2 weeks ago</div>
                </div>
              </div>
              <div className="text-green-600 font-bold">+75 pts</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

