import Link from "next/link"
import Trabajos_Card from "./Trabajos_Card"

const Trabajos_Grid = () => {
  const works = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "Web Development",
      image: "/placeholder.svg?height=400&width=600",
      description: "Complete e-commerce solution with modern design",
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      id: 2,
      title: "Brand Identity Design",
      category: "Design",
      image: "/placeholder.svg?height=400&width=600",
      description: "Comprehensive brand identity for tech startup",
      tags: ["Branding", "Logo Design", "Guidelines"],
    },
    {
      id: 3,
      title: "Mobile Banking App",
      category: "Mobile Development",
      image: "/placeholder.svg?height=400&width=600",
      description: "Secure and intuitive mobile banking application",
      tags: ["React Native", "Security", "UX/UI"],
    },
    {
      id: 4,
      title: "Digital Marketing Campaign",
      category: "Marketing",
      image: "/placeholder.svg?height=400&width=600",
      description: "Multi-channel marketing campaign for product launch",
      tags: ["Social Media", "PPC", "Analytics"],
    },
    {
      id: 5,
      title: "SaaS Dashboard",
      category: "Web Development",
      image: "/placeholder.svg?height=400&width=600",
      description: "Analytics dashboard for SaaS platform",
      tags: ["Vue.js", "D3.js", "API Integration"],
    },
    {
      id: 6,
      title: "Restaurant Website",
      category: "Web Development",
      image: "/placeholder.svg?height=400&width=600",
      description: "Modern website with online ordering system",
      tags: ["WordPress", "WooCommerce", "Responsive"],
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work) => (
            <Link key={work.id} href={`/trabajos/${work.id}`}>
              <Trabajos_Card work={work} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trabajos_Grid
