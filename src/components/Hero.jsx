import { FaWhatsapp } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Sayuran Organik
              <span className="block text-emerald-500">
                Berkualitas Premium
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              Dipilih dengan teliti, dicuci higienis, dikirim segar ke rumah
              Anda setiap hari
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/6289647772834?text=Halo%20VeggieClean,%20saya%20mau%20pesan%20sayuran"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <FaWhatsapp className="text-2xl" />
                <span>Pesan via WhatsApp</span>
              </a>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">✓</span>
                <span>100% Higienis</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">✓</span>
                <span>Pengiriman Cepat</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/hero.png"
                alt="Fresh Vegetables Basket"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 hidden sm:block">
              <div className="text-center">
                <p className="text-3xl font-bold text-emerald-500">500+</p>
                <p className="text-sm text-gray-600">Pelanggan Puas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
