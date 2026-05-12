import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400 pt-16 pb-8 px-6 md:px-12 border-t border-zinc-900 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <h1 className="text-2xl font-bold text-yellow-500 mb-4 tracking-wider">럭셔리 Sports Club</h1>
          <p className="text-zinc-400 font-light leading-relaxed">
            A premium club dedicated to your fitness and sports needs, redefined in absolute luxury.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-zinc-200 mb-6 tracking-wide uppercase">Quick Links</h2>
          <div className="flex flex-col gap-3">
            <Link to="/" className="hover:text-yellow-500 transition-colors inline-block w-max">Home</Link>
            <Link to="/services" className="hover:text-yellow-500 transition-colors inline-block w-max">Services</Link>
            <Link to="/contact" className="hover:text-yellow-500 transition-colors inline-block w-max">Contact</Link>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-zinc-200 mb-6 tracking-wide uppercase">Contact Info</h2>
          <div className="flex flex-col gap-3">
            <a href="#" className="hover:text-yellow-500 transition-colors flex items-center gap-2">📞 +1 234 567 8900</a>
            <a href="#" className="hover:text-yellow-500 transition-colors flex items-center gap-2">✉️ info@luxurysportsclub.com</a>
            <a href="#" className="hover:text-yellow-500 transition-colors flex items-center gap-2">📍 123 Elite Ave, City</a>
          </div>
        </div>
      </div>
      <p className="text-center text-zinc-600 text-sm pt-8 border-t border-zinc-900">
        © 2026 Luxury Sports Club. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
