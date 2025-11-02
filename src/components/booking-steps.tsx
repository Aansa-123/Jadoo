import type React from "react"
import { MapPin, Luggage, Users, Share2, Bookmark } from "lucide-react"

interface Step {
  id: number
  title: string
  description: string
  color: string
  icon: React.ReactNode
}

const steps: Step[] = [
  {
    id: 1,
    title: "Choose Destination",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Urna, tortor tempus.",
    color: "bg-yellow-500",
    icon: <Luggage className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "Make Payment",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Urna, tortor tempus.",
    color: "bg-orange-500",
    icon: <Share2 className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "Reach airport on Selected Date",
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Urna, tortor tempus.",
    color: "bg-teal-600",
    icon: <MapPin className="w-6 h-6" />,
  },
]

export default function BookingSteps() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Section */}
          <div>
            <p className="text-sm font-medium text-gray-500 mb-3">Easy and Fast</p>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12 leading-tight">
              Book Your Next Trip <br />
              In 3 Easy Steps
            </h2>

            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.id} className="flex gap-4">
                  <div className={`flex items-center justify-center w-14 h-14 rounded-lg ${step.color} text-white`}>
                    {step.icon}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ✅ Right Section - Cards */}
          <div className="flex justify-center lg:justify-end relative h-96">

            {/* Main Card */}
            <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src="/d4.webp" className="w-full h-full object-cover" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">Trip To Greece</h3>
                  <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <p className="text-xs font-medium text-blue-600">Ongoing</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">14-29 June | by Robbin J</p>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-700">Trip to Rome</span>
                    <span className="text-sm font-bold text-orange-500">40% completed</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-full w-2/5 bg-orange-500 rounded-full"></div>
                  </div>
                </div>

                {/* User */}
                <div className="flex items-center gap-3 border-b pb-4 mb-4">
                  <img src="/d4-woman.png" className="w-10 h-10 rounded-full object-cover border-2 border-blue-300" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Robbin J</p>
                    <p className="text-xs text-gray-500">Trip organizer</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-gray-100 rounded-lg"><Share2 className="w-5 h-5" /></button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg"><Bookmark className="w-5 h-5" /></button>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Users className="w-4 h-4 text-gray-600" />
                    <span className="text-gray-600">24 people going</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ Small Floating Card */}
            <div className="absolute -bottom-4 -right-10 w-48 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <img src="/d4.webp" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-xs text-gray-500">Ongoing</p>
                <p className="text-sm font-semibold text-gray-900">Trip to Rome</p>
                <p className="text-xs text-blue-600 font-medium">40% completed</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
