import Link from "next/link"
import { ArrowRight } from "lucide-react"

const Home_FeaturedWorks = () => {
  const works = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "Web Development",
      image: "/placeholder.svg?height=400&width=600",
      description: "Complete e-commerce solution with modern design and seamless user experience",
    },
    {
      id: 2,
      title: "Brand Identity",
      category: "Design",
      image: "/placeholder.svg?height=400&width=600",
      description: "Comprehensive brand identity design for a tech startup",
    },
    {
      id: 3,
      title: "Mobile App",
      category: "App Development",
      image: "/placeholder.svg?height=400&width=600",
      description: "Native mobile application with intuitive user interface",
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="heading-lg mb-4">Featured Works</h2>
            <p className="body-lg text-gray-600">Discover our latest projects and success stories</p>
          </div>
          <Link
            href="/trabajos"
            className="hidden md:inline-flex items-center text-orange-500 hover:text-orange-600 font-semibold transition-colors duration-200"
          >
            View All Works
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work) => (
            <div key={work.id} className="group cursor-pointer">
              <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden mb-6">
                <img
                  src={work.image || "/placeholder.svg"}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-2">
                <span className="text-sm text-orange-500 font-medium">{work.category}</span>
                <h3 className="text-xl font-semibold group-hover:text-orange-500 transition-colors duration-200">
                  {work.title}
                </h3>
                <p className="text-gray-600">{work.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link href="/trabajos" className="btn-primary inline-flex items-center">
            View All Works
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Home_FeaturedWorks
