'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Upload, Sparkles, Loader2, CheckCircle2 } from 'lucide-react'

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setResult(null)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzeImage = async () => {
    setAnalyzing(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResults = [
        {
          category: 'Laptop Computer',
          confidence: 94.5,
          subcategory: 'Portable Computing Device',
          estimatedValue: 2500,
          materials: ['Aluminum', 'Plastic', 'Lithium Battery', 'Circuit Boards'],
          recyclableComponents: ['Screen', 'Battery', 'Motherboard', 'Casing'],
          co2Impact: 15.2,
          points: 180
        },
        {
          category: 'Smartphone',
          confidence: 96.8,
          subcategory: 'Mobile Phone',
          estimatedValue: 1200,
          materials: ['Glass', 'Aluminum', 'Lithium Battery', 'Copper'],
          recyclableComponents: ['Screen', 'Battery', 'Circuit Board', 'Casing'],
          co2Impact: 8.5,
          points: 150
        },
        {
          category: 'Television',
          confidence: 91.2,
          subcategory: 'LED TV',
          estimatedValue: 3200,
          materials: ['LED Panel', 'Plastic', 'Copper', 'Steel'],
          recyclableComponents: ['Display Panel', 'Circuit Boards', 'Frame'],
          co2Impact: 22.8,
          points: 220
        }
      ]
      
      setResult(mockResults[Math.floor(Math.random() * mockResults.length)])
      setAnalyzing(false)
    }, 2500)
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Navigation */}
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
          <div className="flex items-center space-x-3 mb-2">
            <Sparkles className="w-10 h-10 text-accent-primary" />
            <h1 className="text-4xl font-bold gradient-text">AI Image Classification</h1>
          </div>
          <p className="text-xl text-gray-400">Upload a photo of your e-waste for instant AI analysis</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card p-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
              <Upload className="w-6 h-6 text-accent-primary" />
              <span>Upload Image</span>
            </h2>
            
            <div className="border-4 border-dashed border-dark-border hover:border-accent-primary/50 rounded-xl p-8 text-center mb-6 transition-colors bg-dark-bg/50">
              {preview ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <img src={preview} alt="Preview" className="max-w-full h-64 mx-auto object-contain mb-4 rounded-lg" />
                  <button
                    onClick={() => { setPreview(null); setSelectedFile(null); setResult(null) }}
                    className="text-red-400 hover:text-red-300 font-semibold transition-colors"
                  >
                    Remove Image
                  </button>
                </motion.div>
              ) : (
                <label className="cursor-pointer block">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="inline-block"
                  >
                    <div className="text-6xl mb-4">📷</div>
                  </motion.div>
                  <div className="text-lg font-semibold text-white mb-2">Click to upload or drag and drop</div>
                  <div className="text-sm text-gray-400">PNG, JPG, JPEG up to 10MB</div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {selectedFile && !result && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={analyzeImage}
                disabled={analyzing}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? (
                  <span className="flex items-center justify-center">
                    <Loader2 className="animate-spin h-5 w-5 mr-3" />
                    Analyzing with AI...
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Analyze Image
                  </span>
                )}
              </motion.button>
            )}

            <div className="mt-6 card bg-dark-bg p-4">
              <p className="font-semibold text-white mb-2">How it works:</p>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-400">
                <li>Upload a clear photo of your e-waste item</li>
                <li>AI analyzes the image in real-time</li>
                <li>Get instant classification and value estimation</li>
                <li>Schedule pickup with one click</li>
              </ol>
            </div>
          </motion.div>

          {/* Results Section */}
          <div>
            {result ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card p-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                    <CheckCircle2 className="w-6 h-6 text-accent-primary" />
                    <span>AI Analysis Results</span>
                  </h2>
                  <span className="bg-accent-primary/20 text-accent-primary px-3 py-1 rounded-full text-sm font-semibold border border-accent-primary/30">
                    {result.confidence}% Confidence
                  </span>
                </div>

                <div className="space-y-6">
                  {/* Category */}
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-1">Detected Category</div>
                    <div className="text-2xl font-bold text-white">{result.category}</div>
                    <div className="text-gray-400">{result.subcategory}</div>
                  </div>

                  {/* Estimated Value */}
                  <div className="card bg-gradient-to-br from-accent-primary/10 to-green-600/10 border border-accent-primary/20 p-4">
                    <div className="text-sm font-semibold text-gray-400 mb-1">Estimated Value</div>
                    <div className="text-3xl font-bold text-accent-primary">₹{result.estimatedValue}</div>
                  </div>

                  {/* Points */}
                  <div className="card bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20 p-4">
                    <div className="text-sm font-semibold text-gray-400 mb-1">Reward Points</div>
                    <div className="text-3xl font-bold text-purple-400">{result.points} points</div>
                  </div>

                  {/* Materials */}
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-2">Detected Materials</div>
                    <div className="flex flex-wrap gap-2">
                      {result.materials.map((material: string, i: number) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-dark-bg text-gray-300 px-3 py-1 rounded-full text-sm border border-dark-border"
                        >
                          {material}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Recyclable Components */}
                  <div>
                    <div className="text-sm font-semibold text-gray-400 mb-2">Recyclable Components</div>
                    <ul className="space-y-1">
                      {result.recyclableComponents.map((comp: string, i: number) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center text-gray-300"
                        >
                          <span className="text-accent-primary mr-2">✓</span>
                          {comp}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Environmental Impact */}
                  <div className="card bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border border-blue-500/20 p-4">
                    <div className="text-sm font-semibold text-gray-400 mb-1">CO₂ Impact</div>
                    <div className="text-2xl font-bold text-blue-400">{result.co2Impact} kg CO₂ saved</div>
                    <div className="text-sm text-gray-400 mt-1">by recycling this item</div>
                  </div>

                  {/* Action Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href="/dashboard/pickup"
                      className="btn-primary w-full text-center block"
                    >
                      Schedule Pickup for This Item
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="card p-8 text-center"
              >
                <div className="text-6xl mb-4">🤖</div>
                <h2 className="text-2xl font-bold text-white mb-4">Waiting for Image</h2>
                <p className="text-gray-400 mb-6">
                  Upload an image to see AI-powered analysis including category detection, value estimation, and environmental impact.
                </p>
                <div className="card bg-dark-bg p-6 text-left">
                  <p className="font-semibold text-white mb-2">Supported Items:</p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                    <div>• Laptops & Computers</div>
                    <div>• Smartphones & Tablets</div>
                    <div>• TVs & Monitors</div>
                    <div>• Batteries</div>
                    <div>• Appliances</div>
                    <div>• Electronic Devices</div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Sample Images Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 card p-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Sample Images (Try These!)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '💻', label: 'Laptop' },
              { icon: '📱', label: 'Smartphone' },
              { icon: '📺', label: 'Television' },
              { icon: '🔋', label: 'Batteries' }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, borderColor: 'var(--accent-primary)' }}
                className="text-center p-4 border-2 border-dark-border rounded-lg cursor-pointer transition-all bg-dark-bg hover:bg-dark-border"
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="text-sm font-semibold text-white">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
