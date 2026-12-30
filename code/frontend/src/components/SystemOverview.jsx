import { Server, Database, Shield } from 'lucide-react'
const SystemOverview = ({ mode }) => (
  <section className="glass-card p-6">
    <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Server className="w-6 h-6 text-vitarn-orange" /> System overview</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 bg-glass-100 rounded-xl">
        <div className="font-semibold flex items-center gap-2"><Database className="w-5 h-5 text-vitarn-gold"/> Data source</div>
        <p className="text-sm text-gray-200 mt-3">{mode}. Public metadata snapshot; no database required.</p>
      </div>
      <div className="p-4 bg-glass-100 rounded-xl">
        <div className="font-semibold flex items-center gap-2"><Shield className="w-5 h-5 text-vitarn-gold"/> Limits</div>
        <p className="text-sm text-gray-200 mt-3">CPU, memory, network, security posture and service health are not monitored. Do not infer live operational status from this catalog.</p>
      </div>
    </div>
  </section>
)
export default SystemOverview

