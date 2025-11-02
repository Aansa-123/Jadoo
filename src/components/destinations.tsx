import { MapPin, Clock } from "lucide-react"

interface Destination {
  id: number
  name: string
  country: string
  price: string
  duration: string
  image: string
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "Rome",
    country: "Italy",
    price: "$1,542",
    duration: "3-night trip",
    image: "/d1.jpg",
  },
  {
    id: 2,
    name: "London",
    country: "UK",
    price: "$1,435",
    duration: "3-night trip",
    image: "/d2.jpg",
  },
  {
    id: 3,
    name: "Full Europe",
    country: "Europe",
    price: "$3,116",
    duration: "30-night trip",
    image: "/d3.jpg",
  },
]

export default function Destinations() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-purple-600 mb-2">Top Selling</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">Top Destinations</h2>
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-72 bg-gray-100">
                <img
                  src={destination.image || "/placeholder.svg"}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Price Badge - Bottom Right */}
                <div className="absolute bottom-4 right-4 bg-white rounded-full px-3 py-1 shadow-lg">
                  <p className="text-sm font-semibold text-gray-900">{destination.price}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{destination.name}</h3>
                    <p className="text-sm text-gray-600">{destination.country}</p>
                  </div>
                  <MapPin className="w-5 h-5 text-gray-400" />
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{destination.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
