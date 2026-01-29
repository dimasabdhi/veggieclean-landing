import { IoLeaf, IoLogoWhatsapp, IoMail, IoLocation, IoTimeOutline } from 'react-icons/io5'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <IoLeaf className="text-3xl text-emerald-500" />
              <span className="text-2xl font-bold text-white">VeggieClean</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Sayuran segar & higienis, langsung ke rumah Anda. Kualitas terjamin, harga terjangkau.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Hubungi Kami</h3>
            <div className="space-y-3">
              <a
                href="https://wa.me/6289647772834"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-emerald-500 transition-colors"
              >
                <IoLogoWhatsapp className="text-xl" />
                <span>0896-4777-2834</span>
              </a>
              <div className="flex items-center space-x-3">
                <IoMail className="text-xl" />
                <span>info@veggieclean.id</span>
              </div>
              <div className="flex items-start space-x-3">
                <IoLocation className="text-xl mt-1" />
                <span>Jl. Mangun Jaya Indah 1<br />Perumahan Mangun Jaya, Jakarta</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Jam Operasional</h3>
            <div className="flex items-start space-x-3">
              <IoTimeOutline className="text-xl mt-1" />
              <div>
                <p className="font-semibold text-white">Senin - Minggu</p>
                <p className="text-gray-400">08.00 - 20.00 WIB</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} VeggieClean. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
