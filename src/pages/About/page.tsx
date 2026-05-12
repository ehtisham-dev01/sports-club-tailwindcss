import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="bg-zinc-950 text-zinc-100">
      {/* HERO */}
      <section className="relative flex flex-col md:flex-row items-center justify-between gap-12 py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden min-h-[560px]">
        <div className="flex-1 relative z-10">
          <span className="inline-block bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 px-5 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide uppercase">🏆 Est. 2005</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 tracking-tight">About <span className="text-yellow-500">Sports Club</span></h1>
          <p className="text-lg text-zinc-400 max-w-xl mb-10 leading-relaxed">Two decades of passion, excellence, and athletic achievement. We are more than a club — we are a community dedicated to luxury and elite performance.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/services" className="inline-block px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-bold rounded-sm transition-colors uppercase tracking-widest shadow-lg">Explore Services</Link>
            <Link to="/contact" className="inline-block px-8 py-3 bg-transparent border-2 border-zinc-700 hover:border-yellow-500 text-zinc-300 hover:text-yellow-500 font-bold rounded-sm transition-colors uppercase tracking-widest">Contact Us</Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center relative z-10 mt-12 md:mt-0">
          <div className="relative w-full max-w-md">
            <img src="/images/image1.png" alt="Sports Club" className="w-full h-80 object-cover rounded-xl shadow-2xl border border-zinc-800" />
            <div className="absolute -bottom-6 -left-6 bg-yellow-500 text-zinc-950 px-6 py-4 rounded-lg shadow-xl text-center border border-yellow-400">
              <span className="block text-3xl font-black leading-none">20+</span>
              <span className="text-xs font-bold uppercase tracking-wider">Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-center border-t border-zinc-900">
        <div className="inline-block bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">Who We Are</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-8">A Legacy of <span className="text-yellow-500">Sporting Excellence</span></h2>
        <p className="max-w-3xl mx-auto text-lg text-zinc-400 leading-relaxed mb-16">Founded in 2005, Sports Club has grown from a small local gymnasium into one of the region's most respected multi-sport facilities.</p>
        <div className="flex justify-center flex-wrap gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center w-48 hover:-translate-y-2 transition-transform shadow-lg">
            <span className="text-4xl block mb-4">🏅</span>
            <p className="font-semibold text-zinc-200">Professional Coaches</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center w-48 hover:-translate-y-2 transition-transform shadow-lg">
            <span className="text-4xl block mb-4">🎯</span>
            <p className="font-semibold text-zinc-200">Goal-Driven Training</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center w-48 hover:-translate-y-2 transition-transform shadow-lg">
            <span className="text-4xl block mb-4">🤝</span>
            <p className="font-semibold text-zinc-200">Strong Community</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 text-center w-48 hover:-translate-y-2 transition-transform shadow-lg">
            <span className="text-4xl block mb-4">🏟️</span>
            <p className="font-semibold text-zinc-200">World-Class Facilities</p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-zinc-900 py-24 px-6 md:px-12 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-10 relative overflow-hidden shadow-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700">
            <div className="text-5xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">Our Mission</h3>
            <p className="text-zinc-300 leading-relaxed mb-8 text-lg">To inspire and empower every member to reach their full athletic potential through expert coaching and an inclusive luxury community.</p>
            <ul className="space-y-3">
              <li className="text-zinc-400 font-medium">✅ Inclusive sports for all ages</li>
              <li className="text-zinc-400 font-medium">✅ Expert-led training programs</li>
              <li className="text-zinc-400 font-medium">✅ Safe and welcoming environment</li>
            </ul>
          </div>
          <div className="rounded-2xl p-10 relative overflow-hidden shadow-2xl bg-gradient-to-br from-zinc-950 to-black border border-zinc-800">
            <div className="text-5xl mb-6">🔭</div>
            <h3 className="text-2xl font-bold text-yellow-500 mb-4">Our Vision</h3>
            <p className="text-zinc-300 leading-relaxed mb-8 text-lg">To become the leading luxury sports club in the region by 2030, recognized for producing champion athletes and hosting international events.</p>
            <ul className="space-y-3">
              <li className="text-zinc-400 font-medium">🌟 National-level competitions</li>
              <li className="text-zinc-400 font-medium">🌟 International standard facilities</li>
              <li className="text-zinc-400 font-medium">🌟 10,000+ active members</li>
            </ul>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="relative z-10 text-center">
          <div className="inline-block bg-zinc-800 text-zinc-300 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-zinc-700">Our Numbers</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white">Achievements That <span className="text-yellow-500">Speak Loudly</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: '👥', num: '1,248', label: 'Total Members' },
              { icon: '🏃', num: '342', label: 'Active Players' },
              { icon: '🏆', num: '87%', label: 'Win Rate' },
              { icon: '🎓', num: '48', label: 'Pro Coaches' },
              { icon: '⚽', num: '24', label: 'Registered Teams' },
              { icon: '📅', num: '20+', label: 'Years Active' },
            ].map((s, i) => (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:-translate-y-2 transition-transform shadow-lg" key={i}>
                <div className="text-3xl mb-4">{s.icon}</div>
                <div className="text-3xl font-black text-yellow-500 mb-2">{s.num}</div>
                <div className="text-zinc-400 text-sm font-semibold uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPORTS GRID */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-center border-t border-zinc-900">
        <div className="inline-block bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">What We Offer</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white">Sports &amp; <span className="text-yellow-500">Disciplines</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { emoji: '⚽', name: 'Football', desc: '5-a-side, 11-a-side, youth leagues' },
            { emoji: '🎾', name: 'Tennis', desc: 'Indoor & outdoor courts, coaching' },
            { emoji: '🏊', name: 'Swimming', desc: 'Olympic pool, competitive training' },
            { emoji: '🏏', name: 'Cricket', desc: 'Net sessions, full ground matches' },
            { emoji: '🏀', name: 'Basketball', desc: '3x3 and full-court games, leagues' },
            { emoji: '🥊', name: 'Boxing', desc: 'Fitness boxing, sparring sessions' },
            { emoji: '🏋️', name: 'Gym & Fitness', desc: '24/7 equipped gym, personal training' },
            { emoji: '🏸', name: 'Badminton', desc: '4 indoor courts, tournaments' },
          ].map((s, i) => (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:-translate-y-2 transition-transform shadow-lg" key={i}>
              <div className="text-4xl mb-4">{s.emoji}</div>
              <h4 className="text-lg font-bold text-zinc-100 mb-2">{s.name}</h4>
              <p className="text-zinc-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COACHES */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-center border-t border-zinc-900 mb-12">
        <div className="inline-block bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">Our People</div>
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white">Meet Our <span className="text-yellow-500">Head Coaches</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { initials: 'MR', name: 'Marcus Reid', role: 'Head Football Coach', desc: '15 years coaching experience, former national team midfielder.', gradient: 'from-zinc-700 to-zinc-900', award: '🏆 3x League Title' },
            { initials: 'SA', name: 'Sofia Ahmed', role: 'Head Tennis Coach', desc: 'ITF certified coach, former top-50 ranked player internationally.', gradient: 'from-zinc-800 to-black', award: '🎾 ITF Certified' },
            { initials: 'JK', name: 'James Karimi', role: 'Fitness & Gym Director', desc: 'Certified strength & conditioning specialist with 12 years experience.', gradient: 'from-yellow-600 to-yellow-800', award: '💪 NSCA Certified' },
            { initials: 'LP', name: 'Lena Park', role: 'Head Swimming Coach', desc: 'Olympic-level swimmer turned coach, specializing in competitive training.', gradient: 'from-zinc-800 to-zinc-950', award: '🏊 Olympic Alumna' },
          ].map((c, i) => (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-xl flex flex-col items-center hover:-translate-y-2 transition-transform text-center" key={i}>
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${c.gradient} flex items-center justify-center text-2xl font-bold text-white mb-6 shadow-inner border border-zinc-700/50`}>
                <span>{c.initials}</span>
              </div>
              <h4 className="text-lg font-bold text-zinc-100 mb-1">{c.name}</h4>
              <span className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-4 block">{c.role}</span>
              <p className="text-zinc-400 text-sm mb-6 flex-grow">{c.desc}</p>
              <div className="bg-zinc-950 border border-zinc-800 px-4 py-2 rounded-lg text-xs font-semibold text-zinc-300 w-full mt-auto">
                <span>{c.award}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
