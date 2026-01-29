import { IoLeafOutline, IoRocketOutline, IoCheckmarkCircleOutline, IoWalletOutline } from 'react-icons/io5'

const features = [
  {
    icon: IoLeafOutline,
    title: '100% Higienis',
    description: 'Dicuci dengan air mengalir & food-grade sanitizer untuk kesehatan keluarga Anda',
  },
  {
    icon: IoRocketOutline,
    title: 'Pengiriman Cepat',
    description: 'Same-day delivery untuk area Jakarta & sekitarnya. Pesan pagi, terima siang',
  },
  {
    icon: IoCheckmarkCircleOutline,
    title: 'Kualitas Terjamin',
    description: 'Sayuran segar dipetik pagi hari dan langsung dikirim ke rumah Anda',
  },
  {
    icon: IoWalletOutline,
    title: 'Harga Terjangkau',
    description: 'Langsung dari petani tanpa middleman. Kualitas premium, harga bersahabat',
  },
]

const Features = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Kenapa Pilih VeggieClean?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kami berkomitmen memberikan sayuran terbaik dengan layanan terpercaya
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl hover:bg-green-50 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
