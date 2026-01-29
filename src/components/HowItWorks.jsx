const steps = [
  {
    number: '01',
    title: 'Pilih Sayuran',
    description: 'Browse katalog dan pilih sayuran segar yang Anda butuhkan',
  },
  {
    number: '02',
    title: 'Pesan via WhatsApp',
    description: 'Hubungi kami melalui WhatsApp untuk konfirmasi pesanan',
  },
  {
    number: '03',
    title: 'Kami Proses',
    description: 'Tim kami akan menyiapkan dan mengemas sayuran dengan higienis',
  },
  {
    number: '04',
    title: 'Terima Pesanan',
    description: 'Sayuran segar dikirim langsung ke rumah Anda pada hari yang sama',
  },
]

const HowItWorks = () => {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Cara Pemesanan
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Proses pemesanan yang mudah dan cepat, hanya dalam 4 langkah sederhana
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-700 opacity-30" />
              )}
              <div className="relative text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full mb-6 shadow-lg relative z-10">
                  <span className="text-3xl font-bold text-white">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
