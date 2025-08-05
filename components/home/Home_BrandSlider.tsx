const Home_BrandSlider = () => {
  const brands = [
    "Microsoft",
    "Google",
    "Apple",
    "Amazon",
    "Meta",
    "Netflix",
    "Spotify",
    "Adobe",
    "Tesla",
    "Nike",
    "Coca-Cola",
    "Samsung",
    "Intel",
    "Oracle",
    "Salesforce",
    "IBM",
  ]

  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="container-custom mb-8">
        <h2 className="text-center text-gray-600 font-medium">Trusted by leading brands worldwide</h2>
      </div>

      {/* First Row */}
      <div className="relative mb-8">
        <div className="flex animate-slide-infinite">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={`row1-${index}`}
              className="flex-shrink-0 mx-8 text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>

      {/* Second Row */}
      <div className="relative">
        <div className="flex animate-slide-infinite" style={{ animationDirection: "reverse" }}>
          {[...brands.slice(8), ...brands.slice(0, 8), ...brands.slice(8), ...brands.slice(0, 8)].map(
            (brand, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 mx-8 text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                {brand}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default Home_BrandSlider
