import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Grid, Activity, Settings, Zap, CheckCircle, AlertCircle } from 'lucide-react'
import ProjectGrid from './components/ProjectGrid'
import SystemOverview from './components/SystemOverview'
import FactoryStats from './components/FactoryStats'

function App() {
  const [projects, setProjects] = useState([])
  const [systemStatus, setSystemStatus] = useState('operational')

  useEffect(() => {
    fetchProjects()
    fetchSystemStatus()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects')
      const data = await response.json()
      setProjects(data)
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch('/api/system/status')
      const data = await response.json()
      setSystemStatus(data.status)
    } catch (error) {
      console.error('Error fetching system status:', error)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card sticky top-4 mx-4 mt-4 p-4 z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-vitarn-gold" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-vitarn-gold to-vitarn-red bg-clip-text text-transparent">
                VitarnCore
              </h1>
              <p className="text-xs text-gray-400">Project Factory Command Center</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
              systemStatus === 'operational' ? 'bg-vitarn-green/20 text-vitarn-green' : 'bg-red-500/20 text-red-400'
            }`}>
              <div className={`w-2 h-2 rounded-full ${systemStatus === 'operational' ? 'bg-vitarn-green animate-pulse' : 'bg-red-400'}`} />
              <span className="text-sm font-semibold capitalize">{systemStatus}</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Grid className="w-6 h-6 text-vitarn-gold" />
              <div>
                <p className="text-gray-400 text-sm">Total Projects</p>
                <p className="text-2xl font-bold">100</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-vitarn-amber" />
              <div>
                <p className="text-gray-400 text-sm">Completed</p>
                <p className="text-2xl font-bold">100</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Activity className="w-6 h-6 text-vitarn-orange" />
              <div>
                <p className="text-gray-400 text-sm">Active Services</p>
                <p className="text-2xl font-bold">10</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-vitarn-red" />
              <div>
                <p className="text-gray-400 text-sm">Uptime</p>
                <p className="text-2xl font-bold">99.9%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 pb-12 space-y-6"
      >
        <FactoryStats />
        <ProjectGrid projects={projects} />
        <SystemOverview />
      </motion.div>
    </div>
  )
}

export default App
