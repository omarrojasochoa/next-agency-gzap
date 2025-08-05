const Nosotros_Staff = () => {
  const staff = [
    {
      name: "Alex Rodriguez",
      role: "CEO & Founder",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Visionary leader with 10+ years in digital strategy and business development.",
    },
    {
      name: "Sarah Kim",
      role: "Creative Director",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Award-winning designer specializing in brand identity and user experience.",
    },
    {
      name: "Marcus Johnson",
      role: "Lead Developer",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Full-stack developer with expertise in modern web technologies and architecture.",
    },
    {
      name: "Elena Vasquez",
      role: "Marketing Strategist",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Digital marketing expert focused on data-driven campaigns and growth strategies.",
    },
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-6">Meet Our Team</h2>
          <p className="body-lg text-gray-600 max-w-3xl mx-auto">
            Our diverse team of experts brings together years of experience in design, development, and digital
            marketing to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="aspect-square bg-gray-200 rounded-2xl overflow-hidden mb-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <div className="text-orange-500 font-medium mb-3">{member.role}</div>
              <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Nosotros_Staff
