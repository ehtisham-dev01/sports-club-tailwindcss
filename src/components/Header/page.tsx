import { Link } from 'react-router-dom'

interface HeaderProps {
  title: string
  subtitle: string
  buttonLabel?: string
  buttonTo?: string
}

function Header({ title, subtitle, buttonLabel, buttonTo }: HeaderProps) {
  return (
    <header className="bg-zinc-900 text-zinc-100 py-24 px-6 text-center rounded-xl my-8 mx-4 md:mx-12 shadow-2xl border border-zinc-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 to-black/50 pointer-events-none"></div>
      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-yellow-500 mb-6 tracking-tight drop-shadow-lg">{title}</h1>
        <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto font-light leading-relaxed">{subtitle}</p>
        {buttonLabel && buttonTo && (
          <div className="mt-10">
            <Link to={buttonTo} className="inline-block px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-bold rounded-sm transition-all shadow-lg hover:shadow-yellow-600/20 uppercase tracking-widest">
              {buttonLabel}
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
