import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Zap } from 'lucide-react'

const ProjectGrid = ({ projects }) => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const categories = useMemo(() => [...new Set(projects.map(project => project.category))].sort(), [projects])
  const filtered = projects.filter(project => (!category || project.category === category) &&
    (project.name + ' ' + project.category + ' ' + project.description).toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <section className="glass-card p-6" aria-labelledby="project-list-title">
      <h2 id="project-list-title" className="text-xl font-bold mb-4 flex items-center gap-2"><Zap className="w-6 h-6 text-vitarn-gold" /> Project catalog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        <label className="text-sm">Search projects<input type="search" className="glass-input w-full mt-1" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <label className="text-sm">Category<select aria-label="Project category" value={category} onChange={event => setCategory(event.target.value)} className="glass-input w-full mt-1 bg-slate-800"><option value="">All categories</option>{categories.map(item => <option key={item} value={item} className="text-slate-900 bg-white">{item}</option>)}</select></label>
      </div>
      <p role="status" className="text-sm text-gray-300 mb-4">{filtered.length} of {projects.length} projects shown</p>
      {filtered.length === 0 && <p>No matching concepts.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((project, index) => (
          <motion.article key={project.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index, 8) * 0.02 }} className="p-4 bg-glass-100 rounded-xl border border-glass-200">
            <h3 className="font-bold text-lg break-words">{project.name}</h3>
            <p className="text-xs text-gray-300 mt-1">{project.category}</p>
            <p className="text-xs text-amber-200 mt-2">Under review</p>
            <p className="text-sm text-gray-200 mt-3">{project.description}</p>
            {project.source_url ? <a href={project.source_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex gap-2 items-center text-sm text-amber-200 underline">Public repository <ExternalLink className="w-4 h-4" /></a> : <p className="text-xs text-gray-400 mt-4">Source not linked pending review</p>}
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default ProjectGrid

