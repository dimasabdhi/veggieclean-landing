import { FaWhatsapp } from 'react-icons/fa'

const products = [
  {
    name: 'Wortel Organik',
    price: 'Rp 15.000',
    unit: '/kg',
    image: '/products/wortel.png',
    description: 'Segar & manis',
  },
  {
    name: 'Bayam Hijau',
    price: 'Rp 12.000',
    unit: '/ikat',
    image: '/products/bayam.jpg',
    description: 'Cuci bersih',
  },
  {
    name: 'Tomat Merah',
    price: 'Rp 18.000',
    unit: '/kg',
    image: '/products/tomat.jpg',
    description: 'Matang sempurna',
  },
//   {
//     name: 'Kangkung',
//     price: 'Rp 8.000',
//     unit: '/ikat',
//     image: '/products/kangkung.jpg',
//     description: 'Tanpa pestisida',
//   },
  {
    name: 'Brokoli',
    price: 'Rp 25.000',
    unit: '/buah',
    image: '/products/brokoli.jpg',
    description: 'Import quality',
  },
  {
    name: 'Selada Keriting',
    price: 'Rp 20.000',
    unit: '/pack',
    image: '/products/selada.jpg',
    description: 'Crispy & fresh',
  },
  {
    name: 'Bawang Bombay',
    price: 'Rp 22.000',
    unit: '/kg',
    image: '/products/bawang.jpg',
    description: 'Kualitas premium',
  },
  {
    name: 'Kentang',
    price: 'Rp 16.000',
    unit: '/kg',
    image: '/products/kentang.png',
    description: 'Ukuran besar',
  },
]

const Products = () => {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Produk Sayuran Kami
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pilihan sayuran segar dan berkualitas untuk kebutuhan sehari-hari Anda
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden bg-gray-100 aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x400/10B981/FFFFFF?text=' + product.name
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-emerald-500">{product.price}</span>
                    <span className="text-gray-600">{product.unit}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a
            href="https://wa.me/6289647772834?text=Halo%20VeggieClean,%20saya%20mau%20pesan%20sayuran"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FaWhatsapp className="text-2xl" />
            <span>Pesan Sekarang</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Products
