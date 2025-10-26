'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, MapPin, TrendingUp, Leaf, Recycle, Award, BarChart3, Sparkles } from 'lucide-react'
import Header from './components/Header'
import AnimatedSection from './components/AnimatedSection'

export default function Home() {
  const stats = [
    { value: '50K+', label: 'Items Recycled', icon: Recycle },
    { value: '2.5M kg', label: 'E-Waste Processed', icon: Leaf },
    { value: '890 tons', label: 'CO₂ Prevented', icon: TrendingUp },
    { value: '95%', label: 'Satisfaction', icon: Award },
  ]

  const features = [
    {
      icon: Zap,
      title: 'AI Image Classification',
      description: 'Upload a photo and get instant e-waste identification with 98% accuracy. Know the value and impact immediately.',
      gradient: 'from-accent-primary to-accent-secondary'
    },
    {
      icon: MapPin,
      title: 'Smart Route Optimization',
      description: 'AI-powered routing that saves 40% in fuel costs while maximizing collection efficiency.',
      gradient: 'from-accent-secondary to-accent-tertiary'
    },
    {
      icon: BarChart3,
      title: 'Predictive Analytics',
      description: 'Machine learning models forecast trends and optimize operations for maximum environmental impact.',
      gradient: 'from-accent-tertiary to-accent-primary'
    }
  ]

  const steps = [
    { number: '01', title: 'Take a Photo', description: 'Upload images of your e-waste items' },
    { number: '02', title: 'AI Analysis', description: 'Get instant classification and valuation' },
    { number: '03', title: 'Schedule Pickup', description: 'Book a convenient collection time' },
    { number: '04', title: 'Get Rewarded', description: 'Earn points and track your impact' },
  ]

  return (
    <div className="min-h-screen bg-dark-bg overflow-hidden">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-accent-secondary/5" />
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-accent-primary/20"
            >
              <Sparkles className="w-4 h-4 text-accent-primary" />
              <span className="text-sm text-gray-300">AI-Powered E-Waste Management</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
              <span className="text-white">Transform </span>
              <span className="gradient-text">E-Waste</span>
              <br />
              <span className="text-white">into </span>
              <span className="gradient-text">Opportunity</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Join the revolution in sustainable e-waste recycling. AI-powered classification, smart routing, and instant rewards.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
            >
              <motion.a
                href="/register"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2 group"
              >
                <span>Start Recycling</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#features"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="card text-center group"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-accent-primary" />
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-accent-primary/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-accent-primary rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Powered by <span className="gradient-text">AI Technology</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Advanced features designed for efficient and sustainable e-waste management
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <AnimatedSection key={feature.title} delay={index * 0.2}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="card-hover h-full group"
                  >
                    <div className="mb-6">
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} bg-opacity-10`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                    <motion.div
                      className="mt-6 flex items-center text-accent-primary"
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-sm font-semibold">Learn more</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </motion.div>
                  </motion.div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Simple <span className="gradient-text">Four-Step</span> Process
            </h2>
            <p className="text-xl text-gray-400">From upload to impact in minutes</p>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={step.number} delay={index * 0.15}>
                <div className="text-center space-y-4 group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 border border-accent-primary/30"
                  >
                    <span className="text-3xl font-bold gradient-text">{step.number}</span>
                  </motion.div>
                  <h3 className="text-xl font-bold text-white group-hover:text-accent-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-accent-primary/30 to-transparent" style={{ width: 'calc(100% - 5rem)' }} />
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section id="impact" className="py-32 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection>
            <div className="card p-12 md:p-16 text-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Our <span className="gradient-text">Environmental Impact</span>
              </h2>
              <p className="text-xl text-gray-400 mb-12">Together, we're making a measurable difference</p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { value: '890 tons', label: 'CO₂ Emissions Prevented' },
                  { value: '1.2M kg', label: 'Materials Recovered' },
                  { value: '45K trees', label: 'Equivalent Trees Saved' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="text-5xl md:text-6xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready to Make a <span className="gradient-text">Difference?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Join thousands making the planet cleaner, one device at a time
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="/register" className="btn-primary inline-flex items-center space-x-2 text-lg">
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Leaf className="w-6 h-6 text-accent-primary" />
              <span className="text-xl font-bold gradient-text">EcoCycle</span>
            </div>
            <div className="text-gray-400 text-sm">
              © 2024 EcoCycle. Built with AI for a sustainable future.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

