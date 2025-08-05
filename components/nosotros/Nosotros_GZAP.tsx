const Nosotros_GZAP = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-lg mb-6">The GZAP Story</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2019, GZAP began as a small team of passionate developers and designers who believed that
                every business deserves a powerful digital presence.
              </p>
              <p>
                What started as a vision to bridge the gap between traditional business and digital innovation has grown
                into a full-service digital agency that serves clients worldwide.
              </p>
              <p>
                Today, we combine cutting-edge technology with creative excellence to deliver solutions that not only
                look great but drive measurable business results.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
              <img
                src="/placeholder.svg?height=400&width=400"
                alt="GZAP Team"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Nosotros_GZAP
