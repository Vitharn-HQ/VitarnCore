import { TrendingUp, Grid, FileCode, CheckCircle } from 'lucide-react'

const FactoryStats = ({ projects }) => {
  const stats = [
    { label: 'Catalog entries', value: projects.length, Icon: Grid },
    { label: 'Linked public sources', value: projects.filter(item => item.source_url).length, Icon: FileCode },
    { label: 'Verified projects', value: 'Not assessed here', Icon: CheckCircle },
  ]
  return (
    <section className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><TrendingUp className="w-6 h-6 text-vitarn-amber" /> Catalog statistics</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">{stats.map(({ label, value, Icon }) => (
        <div key={label} className="p-4 bg-glass-100 rounded-xl"><Icon className="w-6 h-6 text-vitarn-gold mb-2" /><p className="text-gray-300 text-sm">{label}</p><p className="text-lg font-bold">{value}</p></div>
      ))}</div>
      <p className="text-sm text-gray-400 mt-4">Build times and success rates are not measured by this dashboard.</p>
    </section>
  )
}
export default FactoryStats

