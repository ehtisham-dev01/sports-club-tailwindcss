import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Login submitted!')
  }

  return (
    <main className="min-h-[calc(100vh-200px)] flex items-center justify-center py-20 px-6 bg-zinc-950">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600"></div>
        <div className="text-center mb-10">
          <span className="text-4xl block mb-4">👑</span>
          <h2 className="text-3xl font-bold text-white mb-2">Member <span className="text-yellow-500">Login</span></h2>
          <p className="text-zinc-400 text-sm">Sign in to access your elite dashboard and schedule.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-zinc-100 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-zinc-100 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full py-4 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-black rounded-sm transition-colors uppercase tracking-widest text-sm shadow-lg hover:shadow-yellow-600/20 mt-4">
            Log In
          </button>
        </form>
        
        <p className="text-center mt-8 text-zinc-500 text-sm">
          Don't have an account? <Link to="/signup" className="text-yellow-500 hover:text-yellow-400 font-bold ml-1 transition-colors">Sign Up</Link>
        </p>
      </div>
    </main>
  )
}

export default Login
