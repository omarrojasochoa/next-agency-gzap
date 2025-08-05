interface Work {
  id: number
  title: string
  category: string
  image: string
  description: string
  tags: string[]
}

interface Trabajos_CardProps {
  work: Work
}

const Trabajos_Card = ({ work }: Trabajos_CardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[4/3] bg-gray-100 rounded-2xl overflow-hidden mb-6">
        <img
          src={work.image || "/placeholder.svg"}
          alt={work.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="space-y-3">
        <span className="text-sm text-orange-500 font-medium">{work.category}</span>
        <h3 className="text-xl font-semibold group-hover:text-orange-500 transition-colors duration-200">
          {work.title}
        </h3>
        <p className="text-gray-600">{work.description}</p>
        <div className="flex flex-wrap gap-2">
          {work.tags.map((tag, index) => (
            <span key={index} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Trabajos_Card
