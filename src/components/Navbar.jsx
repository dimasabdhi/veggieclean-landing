import { IoLeaf } from 'react-icons/io5'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <IoLeaf className="text-3xl text-emerald-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-500 to-emerald-700 bg-clip-text text-transparent">
              VeggieClean
            </span>
          </div>
          <a
            href="https://wa.me/6289647772834?text=Halo%20VeggieClean,%20saya%20mau%20pesan%20sayuran"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-400 hover:bg-yellow-500 text-gray-900 font-semibold px-6 py-2 rounded-full transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            Pesan Sekarang
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
