import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Grid, Activity, CheckCircle, FileCode } from 'lucide-react'
import ProjectGrid from './components/ProjectGrid'
import SystemOverview from './components/SystemOverview'
import FactoryStats from './components/FactoryStats'
import catalog from './data/projects.json'

function App() {
  const [projects, setProjects] = useState(catalog)
  const [mode, setMode] = useState('Local catalog')
  const [error, setError] = useState('')

  useEffect(() => {
    if (import.meta.env.VITE_ENABLE_CATALOG_API !== 'true') return
    const controller = new AbortController()
    let cancelled = false
    const timer = setTimeout(() => controller.abort(), 5000)
    fetch('/api/projects', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Catalog API unavailable')
        return response.json()
      })
      .then(items => {
        const byId = new Map(catalog.map(project => [project.id, project]))
        if (!Array.isArray(items) || items.length !== catalog.length || new Set(items.map(item => item.id)).size !== catalog.length ||
            !items.every(item => byId.get(item.id)?.name === item.name)) throw new Error('Catalog API returned unexpected entries')
        // The bundled, reviewed source links remain authoritative; never accept external links from an API.
        setProjects(items.map(item => byId.get(item.id)))
        setMode('Read-only API connected')
      })
      .catch(err => { if (!cancelled) setError('API unavailable; showing the bundled catalog.'); })
      .finally(() => clearTimeout(timer))
    return () => { cancelled = true; clearTimeout(timer); controller.abort() }
  }, [])

  const fields = [
    { label: 'Listed projects', value: projects.length, Icon: Grid },
    { label: 'Under review', value: projects.filter(item => item.status === 'under_review').length, Icon: CheckCircle },
    { label: 'Public repositories', value: projects.filter(item => item.source_url).length, Icon: FileCode },
    { label: 'Monitored services', value: 'None', Icon: Activity },
  ]

  return (
    <main className="min-h-screen">
      <motion.header initial={{ y: -10 }} animate={{ y: 0 }} className="glass-card mx-4 mt-4 p-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-8 h-8 text-vitarn-gold" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-vitarn-gold to-vitarn-red bg-clip-text text-transparent">VitarnCore</h1>
              <p className="text-xs text-gray-300">Educational project catalog dashboard</p>
            </div>
          </div>
          <div role="status" className="px-4 py-2 rounded-xl bg-amber-400/20 text-amber-200 text-sm font-semibold">{mode}</div>
        </div>
      </motion.header>
      <div className="max-w-7xl mx-auto p-4">
        <p className="text-sm bg-slate-900/60 border border-amber-400/50 rounded-xl p-4 text-amber-100 mb-4">Catalog prototype. No live service monitoring, production certification, deployment or control is provided. Projects are under review.</p>
        {error && <p role="alert" className="text-sm text-amber-200 mb-4">{error}</p>}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {fields.map(({ label, value, Icon }) => (
            <div key={label} className="glass-card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Icon className="w-6 h-6 text-vitarn-gold" />
              <div><p className="text-gray-300 text-sm">{label}</p><p className="text-2xl font-bold">{value}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pb-12 space-y-6">
        <FactoryStats projects={projects} />
        <ProjectGrid projects={projects} />
        <SystemOverview mode={mode} />
      </div>
    </main>
  )
}

export default App

