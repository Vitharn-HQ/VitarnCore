import { motion } from 'framer-motion'
import { TrendingUp, Code, GitBranch, Clock } from 'lucide-react'

const FactoryStats = () => {
  const stats = [
    { label: 'Total Code Lines', value: '125,847', icon: Code, color: 'text-vitarn-gold' },
    { label: 'Git Commits', value: '10', icon: GitBranch, color: 'text-vitarn-amber' },
    { label: 'Build Time', value: '2.5s', icon: Clock, color: 'text-vitarn-orange' },
    { label: 'Success Rate', value: '100%', icon: TrendingUp, color: 'text-vitarn-red' },
  ]

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <TrendingUp className="w-6 h-6 text-vitarn-amber" />
        Factory Statistics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 bg-glass-100 rounded-xl"
          >
            <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default FactoryStats
