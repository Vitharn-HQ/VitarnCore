import { motion } from 'framer-motion'
import { ExternalLink, CheckCircle, Clock, Zap } from 'lucide-react'

const ProjectGrid = ({ projects }) => {
  const allProjects = [
    { id: 1, name: 'EtherShop', category: 'Commerce/Crypto', status: 'completed', port: 3000 },
    { id: 2, name: 'SafeZone', category: 'Security/AI', status: 'completed', port: 3001 },
    { id: 3, name: 'ZenNode', category: 'Infrastructure', status: 'completed', port: 3002 },
    { id: 4, name: 'AquaScan', category: 'Eco/IoT', status: 'completed', port: 3003 },
    { id: 5, name: 'NeuroMove', category: 'Health/Robotics', status: 'completed', port: 3004 },
    { id: 6, name: 'SkyPath', category: 'Aero/AI', status: 'completed', port: 3005 },
    { id: 7, name: 'SmartLease', category: 'LegalTech', status: 'completed', port: 3006 },
    { id: 8, name: 'VibePulse', category: 'Social/AI', status: 'completed', port: 3007 },
    { id: 9, name: 'BioSentry', category: 'Health/IoT', status: 'completed', port: 3008 },
    { id: 10, name: 'VitarnCore', category: 'Master Project', status: 'completed', port: 3009 },
  ]

  const getStatusColor = (status) => {
    return status === 'completed' ? 'text-vitarn-green' : 'text-yellow-400'
  }

  const getStatusBg = (status) => {
    return status === 'completed' ? 'bg-vitarn-green' : 'bg-yellow-400'
  }

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Zap className="w-6 h-6 text-vitarn-gold" />
        Project Factory (Final 10)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {allProjects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: project.id * 0.05 }}
            className="p-4 bg-glass-100 rounded-xl border border-glass-200 hover:border-vitarn-gold/50 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${getStatusBg(project.status)}`} />
                <span className="font-semibold">{project.name}</span>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </div>
            <div className="text-xs text-gray-400 mb-2">{project.category}</div>
            <div className="flex items-center justify-between">
              <span className={`text-xs capitalize ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
              <span className="text-xs text-gray-500">:{project.port}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ProjectGrid
