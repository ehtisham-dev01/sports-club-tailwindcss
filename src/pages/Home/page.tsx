import { Link } from 'react-router-dom'
import Header from '../../components/Header/page'

function Home() {
  return (
    <main className="min-h-[calc(100vh-200px)] py-10 px-4 md:px-12 bg-zinc-950 flex flex-col items-center">
      <div className="w-full max-w-7xl">
        <Header
          title="Welcome to Premium Sports Club"
          subtitle="Your journey to fitness and excellence starts here."
          buttonLabel="Explore Services"
          buttonTo="/services"
        />

        <h2 className="text-3xl font-bold text-center mt-20 mb-12 text-zinc-100 tracking-wide uppercase">Featured Facilities</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl hover:-translate-y-2 hover:shadow-yellow-600/20 transition-all duration-300 flex flex-col">
            <img src="/images/image1.png" alt="Tennis Court" className="w-full h-56 object-cover bg-zinc-800 border-b border-zinc-800" />
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-yellow-500 mb-3 tracking-wide">Tennis Courts</h3>
              <p className="text-zinc-400 mb-6 flex-grow leading-relaxed">Experience our premium outdoor and indoor tennis courts with professional coaching available.</p>
              <Link to="/services" className="text-yellow-500 font-bold hover:text-yellow-400 transition-colors uppercase text-sm tracking-widest mt-auto">Learn more &rarr;</Link>
            </div>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl hover:-translate-y-2 hover:shadow-yellow-600/20 transition-all duration-300 flex flex-col">
            <img src="/images/image2.png" alt="Indoor Gym" className="w-full h-56 object-cover bg-zinc-800 border-b border-zinc-800" />
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-yellow-500 mb-3 tracking-wide">Modern Gym</h3>
              <p className="text-zinc-400 mb-6 flex-grow leading-relaxed">State-of-the-art equipment for all your fitness and strength training needs.</p>
              <Link to="/services" className="text-yellow-500 font-bold hover:text-yellow-400 transition-colors uppercase text-sm tracking-widest mt-auto">Learn more &rarr;</Link>
            </div>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl hover:-translate-y-2 hover:shadow-yellow-600/20 transition-all duration-300 flex flex-col">
            <img src="/images/image3.png" alt="Swimming Pool" className="w-full h-56 object-cover bg-zinc-800 border-b border-zinc-800" />
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-yellow-500 mb-3 tracking-wide">Swimming Pool</h3>
              <p className="text-zinc-400 mb-6 flex-grow leading-relaxed">Olympic size swimming pool available for professional training and relaxation.</p>
              <Link to="/services" className="text-yellow-500 font-bold hover:text-yellow-400 transition-colors uppercase text-sm tracking-widest mt-auto">Learn more &rarr;</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home
