import { Dribbble, Github, Instagram, Linkedin } from "lucide-react"

const Nosotros_FindWork = () => {
  const platforms = [
    {
      name: "Dribbble",
      icon: Dribbble,
      url: "#",
      description: "Creative designs and UI/UX work",
    },
    {
      name: "GitHub",
      icon: Github,
      url: "#",
      description: "Open source projects and code",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "#",
      description: "Professional updates and insights",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "#",
      description: "Behind the scenes and culture",
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-6">Find Our Work On</h2>
          <p className="body-lg text-gray-600 max-w-3xl mx-auto">
            Follow us on various platforms to see our latest work, insights, and behind-the-scenes content.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, index) => (
            <a
              key={index}
              href={platform.url}
              className="group p-6 bg-gray-50 rounded-2xl hover:bg-orange-50 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all duration-200">
                  <platform.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold">{platform.name}</h3>
              </div>
              <p className="text-gray-600 text-sm">{platform.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Nosotros_FindWork
