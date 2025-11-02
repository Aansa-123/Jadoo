const services = [
  {
    id: 1,
    title: "Calculated Weather",
    description:
      "Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening.",
    icon: "📋",
  },
  {
    id: 2,
    title: "Best Flights",
    description: "Engrossed listening. Park gate sell they west hard for the.",
    icon: "✈️",
    hasOrangeAccent: true,
  },
  {
    id: 3,
    title: "Local Events",
    description:
      "Barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.",
    icon: "🎙️",
  },
  {
    id: 4,
    title: "Customization",
    description: "We deliver outsourced aviation services for military customers",
    icon: "⚙️",
  },
]

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-semibold text-gray-500 tracking-widest">CATEGORY</p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">We Offer Best Services</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`relative p-8 text-center space-y-4 hover:transform hover:scale-105 transition ${
                service.hasOrangeAccent ? "rounded-lg overflow-hidden" : ""
              }`}
            >
              {service.hasOrangeAccent && (
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-orange-500 rounded-full -translate-x-1/2 translate-y-1/2"></div>
              )}
              <div className="text-6xl relative z-10">{service.icon}</div>
              <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
