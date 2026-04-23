import { motion } from 'framer-motion'
import { Server, Database, Network, Shield, Cpu, HardDrive } from 'lucide-react'

const SystemOverview = () => {
  const metrics = [
    { label: 'CPU Usage', value: '45%', icon: Cpu, color: 'from-vitarn-gold to-vitarn-amber' },
    { label: 'Memory', value: '62%', icon: HardDrive, color: 'from-vitarn-amber to-vitarn-orange' },
    { label: 'Network', value: '1.2 GB/s', icon: Network, color: 'from-vitarn-orange to-vitarn-red' },
    { label: 'Database', value: '98%', icon: Database, color: 'from-vitarn-red to-vitarn-gold' },
  ]

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Server className="w-6 h-6 text-vitarn-orange" />
        System Overview
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <div key={index} className="p-4 bg-glass-100 rounded-xl">
            <metric.icon className="w-5 h-5 text-gray-400 mb-2" />
            <p className="text-gray-400 text-xs mb-1">{metric.label}</p>
            <p className="text-xl font-bold">{metric.value}</p>
            <div className="mt-2 w-full bg-slate-700 rounded-full h-1">
              <div className={`h-1 rounded-full bg-gradient-to-r ${metric.color}`} style={{ width: metric.value.includes('%') ? metric.value : '80%' }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-glass-100 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-vitarn-green" />
            <span className="font-semibold">Security Status</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Firewall</span>
              <span className="text-vitarn-green">Active</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">SSL/TLS</span>
              <span className="text-vitarn-green">Enabled</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Auth</span>
              <span className="text-vitarn-green">Secure</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-glass-100 rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Server className="w-5 h-5 text-vitarn-gold" />
            <span className="font-semibold">Service Health</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Frontend</span>
              <span className="text-vitarn-green">Running</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Backend</span>
              <span className="text-vitarn-green">Running</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Database</span>
              <span className="text-vitarn-green">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemOverview
