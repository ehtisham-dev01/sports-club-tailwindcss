function Services() {
  const services = [
    {
      img: '/images/image1.png',
      title: 'Tennis Memberships',
      desc: 'Access to indoor and outdoor courts, professional coaching, and tournaments.',
    },
    {
      img: '/images/image2.png',
      title: 'Fitness & Gym',
      desc: '24/7 access to our fully equipped gym, free weights, and fitness classes.',
    },
    {
      img: '/images/image3.png',
      title: 'Swimming Programs',
      desc: 'Heated Olympic size pool with lanes available for all members.',
    },
    {
      img: '/images/image4.png',
      title: 'Spa & Relaxation',
      desc: 'Unwind after a tough workout in our premium spa and sauna facilities.',
    },
  ]

  return (
    <main className="min-h-[calc(100vh-200px)] py-20 px-6 md:px-12 bg-zinc-950 flex flex-col items-center">
      <div className="w-full max-w-7xl text-center">
        <div className="inline-block bg-yellow-500/10 text-yellow-500 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-yellow-500/20">Elite Offerings</div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services &amp; <span className="text-yellow-500">Facilities</span></h2>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-16 leading-relaxed">Explore the wide range of premium facilities we offer to our members, designed to provide an unparalleled luxury sports experience.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl hover:-translate-y-2 hover:shadow-yellow-600/20 transition-all duration-300 flex flex-col text-left group" key={i}>
              <div className="overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-48 object-cover bg-zinc-800 border-b border-zinc-800 group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-zinc-100 mb-3 tracking-wide">{s.title}</h3>
                <p className="text-zinc-400 mb-8 flex-grow leading-relaxed">{s.desc}</p>
                <a href="#" className="inline-block w-full text-center py-3 bg-zinc-800 hover:bg-yellow-600 text-zinc-300 hover:text-zinc-950 font-bold rounded transition-colors uppercase text-sm tracking-widest mt-auto border border-zinc-700 hover:border-yellow-600">Join Now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default Services
