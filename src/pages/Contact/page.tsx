import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Message sent successfully!')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <main className="min-h-[calc(100vh-200px)] py-20 px-6 md:px-12 bg-zinc-950 flex justify-center">
      <div className="w-full max-w-7xl flex flex-wrap gap-12 lg:gap-20">
        
        {/* Contact Form */}
        <div className="flex-1 min-w-[300px]">
          <div className="inline-block bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-yellow-500/20">Get In Touch</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact <span className="text-yellow-500">Us</span></h2>
          <p className="text-zinc-400 mb-10 text-lg leading-relaxed">Have questions about luxury memberships or facilities? Send us a message and our concierge team will assist you.</p>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="John Doe" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-zinc-100 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all"
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-zinc-100 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all"
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">Your Message</label>
                <textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-zinc-100 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all min-h-[150px] resize-y"
                  value={message} 
                  onChange={e => setMessage(e.target.value)} 
                  required 
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-black rounded-sm transition-colors uppercase tracking-widest text-sm shadow-lg hover:shadow-yellow-600/20"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Location Info */}
        <div className="flex-1 min-w-[300px] flex flex-col justify-center">
          <div className="inline-block bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-yellow-500/20 w-max">Visit Us</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">Our <span className="text-yellow-500">Location</span></h2>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl flex flex-col h-full">
            <div className="h-64 bg-zinc-800 w-full relative">
              <img src="https://via.placeholder.com/600x300/18181b/eab308?text=Luxury+Map+Location" alt="Map" className="w-full h-full object-cover opacity-80" />
            </div>
            <div className="p-10 flex flex-col flex-grow justify-center">
              <h3 className="text-2xl font-bold text-yellow-500 mb-6">Headquarters</h3>
              <div className="space-y-4 text-zinc-300 text-lg">
                <p className="flex items-center gap-4"><span className="text-2xl">📍</span> 123 Elite Ave, Luxury City, LC 90210</p>
                <p className="flex items-center gap-4"><span className="text-2xl">📞</span> +1 234 567 8900</p>
                <p className="flex items-center gap-4"><span className="text-2xl">✉️</span> concierge@luxurysportsclub.com</p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </main>
  )
}

export default Contact
