import { Globe, Zap, Target } from "lucide-react"

const Home_OnlinePresence = () => {
  const features = [
    {
      icon: Globe,
      title: "Global Reach",
      description: "Expand your business worldwide with our digital solutions",
    },
    {
      icon: Zap,
      title: "Fast Results",
      description: "See measurable improvements in your online performance",
    },
    {
      icon: Target,
      title: "Targeted Approach",
      description: "Strategic solutions tailored to your specific goals",
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-6">
            Online Presence, <span className="text-orange-500">Results-Oriented</span>
          </h2>
          <p className="body-lg text-gray-600 max-w-3xl mx-auto">
            We don't just build websites – we create digital ecosystems that drive growth, engagement, and measurable
            business results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-200">
                <feature.icon size={32} />
              </div>
              <h3 className="heading-md mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Home_OnlinePresence
