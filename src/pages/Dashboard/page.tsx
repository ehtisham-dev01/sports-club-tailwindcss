import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

const chartData: Record<string, { data: number[]; color: string }> = {
  wins:    { data: [5,8,6,11,9,14,10,13,12,16,11,18], color: '#F59E0B' }, // yellow-500
  members: { data: [40,55,48,72,65,90,80,95,85,110,100,125], color: '#EAB308' }, // yellow-500
  matches: { data: [8,12,10,15,13,18,16,20,17,22,19,24], color: '#CA8A04' }, // yellow-600
}
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function useCounter(target: number, delay = 300) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const step = target / (1600 / 16)
      let current = 0
      const timer = setInterval(() => {
        current += step
        if (current >= target) { current = target; clearInterval(timer) }
        setValue(Math.floor(current))
      }, 16)
      return () => clearInterval(timer)
    }, delay)
    return () => clearTimeout(timeout)
  }, [target, delay])
  return value
}

function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('overview')
  const [chartKey, setChartKey] = useState<keyof typeof chartData>('wins')
  const [memberName, setMemberName] = useState('')
  const [memberEmail, setMemberEmail] = useState('')
  const [memberSport, setMemberSport] = useState('')
  const [memberType, setMemberType] = useState('Basic')
  const [formSuccess, setFormSuccess] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const totalMembers = useCounter(1248)
  const activePlayers = useCounter(342)
  const upcomingMatches = useCounter(8)
  const registeredTeams = useCounter(24)

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  useEffect(() => { drawChart(chartKey) }, [chartKey])

  function drawChart(key: keyof typeof chartData) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const data = chartData[key].data
    const color = chartData[key].color
    const W = canvas.offsetWidth; const H = canvas.height
    canvas.width = W
    const padL=48,padR=20,padT=20,padB=40
    const chartW=W-padL-padR, chartH=H-padT-padB
    const max = Math.max(...data)*1.2
    const barW = chartW/data.length*0.6
    const gap  = chartW/data.length
    let progress = 0
    function render() {
      ctx!.clearRect(0,0,W,H)
      for (let i=0;i<=4;i++) {
        const y = padT+chartH-(i/4)*chartH
        ctx!.strokeStyle='#3f3f46'; ctx!.lineWidth=1 // zinc-700
        ctx!.beginPath(); ctx!.moveTo(padL,y); ctx!.lineTo(W-padR,y); ctx!.stroke()
        ctx!.fillStyle='#a1a1aa'; ctx!.font='11px Inter,sans-serif'; ctx!.textAlign='right' // zinc-400
        ctx!.fillText(String(Math.round(max*i/4)),padL-6,y+4)
      }
      data.forEach((val,i) => {
        const x = padL+i*gap+(gap-barW)/2
        const barH = (val/max)*chartH*Math.min(progress,1)
        const y = padT+chartH-barH
        const grad = ctx!.createLinearGradient(0,y,0,padT+chartH)
        grad.addColorStop(0,color); grad.addColorStop(1,color+'00')
        ctx!.fillStyle=grad
        ctx!.beginPath()
        ctx!.rect(x,y,barW,barH)
        ctx!.fill()
        ctx!.fillStyle='#a1a1aa'; ctx!.font='11px Inter,sans-serif'; ctx!.textAlign='center'
        ctx!.fillText(months[i],padL+i*gap+gap/2,H-8)
      })
      progress+=0.06
      if(progress<1) requestAnimationFrame(render)
    }
    render()
  }

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault()
    if (!memberSport) { alert('Please select a sport.'); return }
    setFormSuccess(`✅ ${memberName} added as ${memberSport} member!`)
    setMemberName(''); setMemberEmail(''); setMemberSport(''); setMemberType('Basic')
    setTimeout(() => setFormSuccess(''), 3000)
  }

  const sidebarLinks = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'members',  icon: '👥', label: 'Members' },
    { id: 'teams',    icon: '⚽', label: 'Teams' },
    { id: 'schedule', icon: '📅', label: 'Schedule' },
    { id: 'equipment',icon: '🏋️', label: 'Equipment' },
    { id: 'reports',  icon: '📈', label: 'Reports' },
  ]

  return (
    <div className="flex min-h-screen bg-zinc-900 font-sans text-zinc-100 overflow-x-hidden">
      {/* SIDEBAR */}
      <aside 
        className={`fixed top-0 left-0 h-full bg-zinc-950 border-r border-zinc-800 z-50 transition-all duration-300 flex flex-col ${sidebarCollapsed ? 'w-20' : 'w-64'} ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="h-20 flex items-center justify-center border-b border-zinc-800 bg-zinc-950/50">
          <span className="text-3xl text-yellow-500">👑</span>
          {!sidebarCollapsed && <span className="ml-3 text-xl font-black tracking-widest text-zinc-100 uppercase">Luxury</span>}
        </div>
        <nav className="flex-grow py-6 flex flex-col gap-2 px-3">
          {sidebarLinks.map(link => (
            <a key={link.id} href={`#${link.id}`}
              className={`flex items-center px-4 py-3 rounded-lg transition-all ${activeLink === link.id ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 shadow-[inset_0_0_15px_rgba(234,179,8,0.1)]' : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'}`}
              onClick={() => { setActiveLink(link.id); if (window.innerWidth <= 768) setMobileSidebarOpen(false); }}>
              <span className={`text-xl ${sidebarCollapsed ? 'mx-auto' : 'mr-4'}`}>{link.icon}</span>
              {!sidebarCollapsed && <span className="font-semibold text-sm tracking-wide">{link.label}</span>}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-zinc-800 flex flex-col gap-2">
          <Link to="/" className="flex items-center px-4 py-3 rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 transition-colors">
            <span className={`text-xl ${sidebarCollapsed ? 'mx-auto' : 'mr-4'}`}>🏠</span>
            {!sidebarCollapsed && <span className="font-semibold text-sm tracking-wide">Back to Site</span>}
          </Link>
          <Link to="/login" className="flex items-center px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors">
            <span className={`text-xl ${sidebarCollapsed ? 'mx-auto' : 'mr-4'}`}>🚪</span>
            {!sidebarCollapsed && <span className="font-semibold text-sm tracking-wide">Logout</span>}
          </Link>
        </div>
      </aside>

      {/* OVERLAY FOR MOBILE */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm" onClick={() => setMobileSidebarOpen(false)}></div>
      )}

      {/* MAIN */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>
        {/* TOPBAR */}
        <header className="h-20 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 sticky top-0 z-30 flex justify-between items-center px-6 md:px-10">
          <div className="flex items-center gap-6">
            <button className="text-2xl text-yellow-500 focus:outline-none hover:text-yellow-400 transition-colors" onClick={() => {
              if (window.innerWidth <= 768) setMobileSidebarOpen(p => !p)
              else setSidebarCollapsed(p => !p)
            }}>☰</button>
            <div className="hidden sm:flex items-center bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 w-64 lg:w-96 focus-within:border-yellow-500 focus-within:ring-1 focus-within:ring-yellow-500 transition-all">
              <span className="text-zinc-500 mr-2">🔍</span>
              <input type="text" placeholder="Search members, teams..." className="bg-transparent border-none outline-none text-sm text-zinc-100 w-full placeholder-zinc-600" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-xl text-zinc-400 hover:text-yellow-500 transition-colors">
              🔔<span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-zinc-950"></span>
            </button>
            <button className="text-xl text-zinc-400 hover:text-yellow-500 transition-colors">📨</button>
            <div className="flex items-center gap-3 pl-6 border-l border-zinc-800">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-600 to-yellow-800 flex items-center justify-center text-sm font-black text-zinc-950 shadow-inner">AD</div>
              <div className="hidden lg:flex flex-col">
                <span className="text-sm font-bold text-zinc-100">Admin</span>
                <span className="text-xs font-semibold text-yellow-500 uppercase tracking-widest">Club Manager</span>
              </div>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="p-6 md:p-10 max-w-7xl mx-auto">
          {/* PAGE TITLE */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Luxury Sports Dashboard</h1>
              <p className="text-zinc-400 text-sm">Welcome back, Admin! Here's your elite overview for today.</p>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 px-4 py-2 rounded-lg text-sm font-semibold text-yellow-500 tracking-wider">
              {today}
            </div>
          </div>

          {/* STAT CARDS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10" id="overview">
            {[
              { icon: '👥', label: 'Total Members', value: totalMembers, change: '+24 this month', border: 'border-l-yellow-500' },
              { icon: '🏃', label: 'Active Players', value: activePlayers, change: '+12 this week', border: 'border-l-yellow-600' },
              { icon: '📅', label: 'Upcoming Matches', value: upcomingMatches, change: 'Next: Sat 17 May', border: 'border-l-zinc-500', isNeutral: true },
              { icon: '🏆', label: 'Registered Teams', value: registeredTeams, change: '+2 new teams', border: 'border-l-yellow-400' },
            ].map((stat, i) => (
              <div className={`bg-zinc-950 border border-zinc-800 ${stat.border} border-l-4 rounded-xl p-6 shadow-xl flex items-center gap-6 hover:-translate-y-1 transition-transform`} key={i}>
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-2xl flex-shrink-0">
                  {stat.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1">{stat.label}</span>
                  <span className="text-2xl font-black text-white mb-1">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</span>
                  <span className={`text-xs font-semibold ${stat.isNeutral ? 'text-zinc-500' : 'text-yellow-500'}`}>
                    {stat.isNeutral ? '' : '↑ '} {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </section>

          {/* CHART + ACTIVITY */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h3 className="text-lg font-bold text-white tracking-wide">📊 Elite Statistics</h3>
                <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                  {(['wins','members','matches'] as const).map(k => (
                    <button key={k}
                      className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${chartKey === k ? 'bg-yellow-600 text-zinc-950 shadow' : 'text-zinc-500 hover:text-zinc-300'}`}
                      onClick={() => setChartKey(k)}>
                      {k}
                    </button>
                  ))}
                </div>
              </div>
              <div className="w-full h-64">
                <canvas ref={canvasRef} id="sportsChart" className="w-full h-full" />
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-xl" id="members">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white tracking-wide">⚡ Match Log</h3>
                <span className="bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider animate-pulse">Live</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs">Match</th>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { match: 'City FC vs Eagles', sport: '⚽', res: 'Win', color: 'text-green-500 bg-green-500/10 border-green-500/20' },
                      { match: 'Tigers vs Lions', sport: '🏏', res: 'Loss', color: 'text-red-500 bg-red-500/10 border-red-500/20' },
                      { match: 'Hawks vs Storm', sport: '🏀', res: 'Win', color: 'text-green-500 bg-green-500/10 border-green-500/20' },
                      { match: 'Ace vs Volley', sport: '🎾', res: 'Draw', color: 'text-zinc-400 bg-zinc-800 border-zinc-700' },
                      { match: 'Sharks vs Wave', sport: '🏊', res: 'Win', color: 'text-green-500 bg-green-500/10 border-green-500/20' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-zinc-900/50 transition-colors">
                        <td className="border-b border-zinc-800/50 py-3 text-zinc-300 text-sm">
                          <span className="mr-2 opacity-70">{row.sport}</span>
                          <span className="font-semibold">{row.match}</span>
                        </td>
                        <td className="border-b border-zinc-800/50 py-3">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${row.color}`}>{row.res}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* TRAINING SCHEDULE + EQUIPMENT */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10" id="schedule">
            <div className="lg:col-span-2 bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white tracking-wide">📅 Training Schedule</h3>
                <button className="text-xs font-bold bg-zinc-900 hover:bg-yellow-600 text-yellow-500 hover:text-zinc-950 border border-zinc-800 hover:border-yellow-600 px-3 py-1.5 rounded transition-colors uppercase tracking-wider" onClick={() => alert('📅 Feature coming soon!')}>+ Add</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs w-24">Time</th>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs">Mon</th>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs">Wed</th>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs">Fri</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { time: '06:00', t1: '⚽ Football', t2: '🏋️ Gym', t3: '🎾 Tennis' },
                      { time: '09:00', t1: '🎾 Tennis', t2: '🏊 Swim', t3: '🏀 Basket' },
                      { time: '15:00', t1: '🏀 Basket', t2: '⚽ Football', t3: '🏋️ Gym' },
                      { time: '18:00', t1: '🏊 Swim', t2: '🏏 Cricket', t3: '⚽ Football' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-zinc-900/50 transition-colors">
                        <td className="border-b border-zinc-800/50 py-4 text-zinc-400 font-semibold text-sm">{row.time}</td>
                        <td className="border-b border-zinc-800/50 py-4"><span className="inline-block bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold px-3 py-1 rounded shadow-sm">{row.t1}</span></td>
                        <td className="border-b border-zinc-800/50 py-4"><span className="inline-block bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold px-3 py-1 rounded shadow-sm">{row.t2}</span></td>
                        <td className="border-b border-zinc-800/50 py-4"><span className="inline-block bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold px-3 py-1 rounded shadow-sm">{row.t3}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-xl" id="equipment">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white tracking-wide">🏋️ Equipment</h3>
                <Link to="/services" className="text-xs font-bold text-yellow-500 hover:text-yellow-400 uppercase tracking-wider transition-colors">Shop</Link>
              </div>
              <div className="space-y-6">
                {[
                  { icon:'⚽', name:'Footballs', qty:'38 / 50', pct:'76%', w:'76%', color:'bg-yellow-600' },
                  { icon:'🎾', name:'Tennis Balls', qty:'120 / 200', pct:'60%', w:'60%', color:'bg-yellow-500' },
                  { icon:'🏏', name:'Cricket Bats', qty:'12 / 30', pct:'40%', w:'40%', color:'bg-red-500' },
                  { icon:'🏀', name:'Basketballs', qty:'18 / 20', pct:'90%', w:'90%', color:'bg-green-500' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-end mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xl opacity-80">{item.icon}</span>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-zinc-200">{item.name}</span>
                          <span className="text-xs text-zinc-500 font-semibold">{item.qty} units</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-zinc-400">{item.pct}</span>
                    </div>
                    <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: item.w }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ADD MEMBER + TEAMS */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="teams">
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white tracking-wide mb-6">➕ Add VIP Member</h3>
              <form onSubmit={handleAddMember} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input type="text" placeholder="John Smith" className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-zinc-100 focus:outline-none focus:border-yellow-500 transition-colors text-sm" value={memberName} onChange={e => setMemberName(e.target.value)} required />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Sport</label>
                    <select className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-zinc-100 focus:outline-none focus:border-yellow-500 transition-colors text-sm appearance-none" value={memberSport} onChange={e => setMemberSport(e.target.value)} required>
                      <option value="">Select Sport</option>
                      <option>⚽ Football</option>
                      <option>🎾 Tennis</option>
                      <option>🏊 Swimming</option>
                      <option>🏏 Cricket</option>
                      <option>🏀 Basketball</option>
                      <option>🏋️ Gym</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Email</label>
                    <input type="email" placeholder="vip@example.com" className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-zinc-100 focus:outline-none focus:border-yellow-500 transition-colors text-sm" value={memberEmail} onChange={e => setMemberEmail(e.target.value)} required />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Tier</label>
                    <select className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-zinc-100 focus:outline-none focus:border-yellow-500 transition-colors text-sm appearance-none" value={memberType} onChange={e => setMemberType(e.target.value)}>
                      <option>Basic</option>
                      <option>Premium</option>
                      <option>Elite</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full mt-2 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-bold py-3 rounded uppercase tracking-widest text-xs transition-colors">Add Member</button>
                {formSuccess && <p className="text-green-500 text-xs font-bold mt-2 text-center">{formSuccess}</p>}
              </form>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 shadow-xl" id="reports">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white tracking-wide">🏆 Top Teams</h3>
                <span className="bg-zinc-800 text-zinc-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-zinc-700">24 Total</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs">Team</th>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs text-center">Wins</th>
                      <th className="border-b border-zinc-800 pb-3 font-semibold text-zinc-500 uppercase tracking-widest text-xs text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { t: 'City Eagles', s: '⚽', w: 12, st: 'Active' },
                      { t: 'Thunder', s: '🏏', w: 8, st: 'Active' },
                      { t: 'Ace Smashers', s: '🎾', w: 15, st: 'Active' },
                      { t: 'Hoops Kings', s: '🏀', w: 6, st: 'Inactive' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-zinc-900/50 transition-colors">
                        <td className="border-b border-zinc-800/50 py-3 text-zinc-300 text-sm font-semibold"><span className="mr-2 opacity-70">{row.s}</span>{row.t}</td>
                        <td className="border-b border-zinc-800/50 py-3 text-zinc-400 text-sm font-black text-center">{row.w}</td>
                        <td className="border-b border-zinc-800/50 py-3 text-right">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${row.st === 'Active' ? 'text-green-500 bg-green-500/10 border-green-500/20' : 'text-red-500 bg-red-500/10 border-red-500/20'}`}>{row.st}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}

export default Dashboard
