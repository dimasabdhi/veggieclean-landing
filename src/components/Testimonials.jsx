import { IoStar } from 'react-icons/io5'

const testimonials = [
  {
    name: 'Ibu Ratna Wijaya',
    initial: 'R',
    gradient: 'from-emerald-400 to-emerald-600',
    review: 'Sayurannya beneran bersih dan segar! Anak-anak jadi doyan makan sayur. Packaging rapi, pelayanan ramah.',
    rating: 5,
    location: 'Jakarta Selatan',
  },
  {
    name: 'Budi Santoso',
    initial: 'B',
    gradient: 'from-green-400 to-green-600',
    review: 'Pengiriman cepat, sayuran selalu fresh. Harga terjangkau untuk kualitas premium. Recommended!',
    rating: 5,
    location: 'Jakarta Timur',
  },
  {
    name: 'Siti Nurhaliza',
    initial: 'S',
    gradient: 'from-teal-400 to-teal-600',
    review: 'Praktis banget, gak perlu repot ke pasar. Sayurannya higienis dan tahan lama. Best choice!',
    rating: 5,
    location: 'Bekasi',
  },
]

const Testimonials = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Kata Pelanggan Kami
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas utama kami
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <IoStar key={i} className="text-amber-400 text-xl" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.review}"
              </p>
              <div className="flex items-center space-x-4">
                <div className={`flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.gradient} shadow-md`}>
                  <span className="text-2xl font-bold text-white">{testimonial.initial}</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
