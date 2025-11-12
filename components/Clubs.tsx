"use client"

import { useState } from "react"

const clubs = [
  {
    name: "Tech Club",
    description: "Explore cutting-edge technologies and build innovative projects",
    details: "Weekly workshops, hackathons, and tech talks. Members get access to exclusive resources and mentorship.",
    image: "/technology-coding.png",
    members: 150,
  },
  {
    name: "Cultural Society",
    description: "Celebrate diversity through art, music, and cultural events",
    details: "Annual cultural fest, music nights, and art exhibitions. Connect with students from diverse backgrounds.",
    image: "/cultural-dance-music.jpg",
    members: 200,
  },
  {
    name: "Sports Club",
    description: "Stay fit and competitive with various sports activities",
    details: "Inter-college tournaments, fitness sessions, and sports events. Professional coaching available.",
    image: "/sports-athletics.jpg",
    members: 180,
  },
]

export default function Clubs() {
  return (
    <section id="clubs" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Clubs & Societies</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {clubs.map((club, index) => (
            <ClubCard key={index} club={club} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ClubCard({ club }: any) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="relative h-96 cursor-pointer perspective-1000"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute w-full h-full backface-hidden rounded-xl shadow-lg overflow-hidden">
          <img src={club.image || "/placeholder.svg"} alt={club.name} className="w-full h-full object-cover" />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <h3 className="text-2xl font-bold text-white mb-2">{club.name}</h3>
            <p className="text-white/90">{club.description}</p>
          </div>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white mb-4">{club.name}</h3>
          <p className="text-white/90 mb-4">{club.details}</p>
          <div className="mt-auto">
            <p className="text-white font-semibold">👥 {club.members} Active Members</p>
            <button className="mt-4 w-full bg-white text-purple-600 font-bold py-3 rounded-lg hover:bg-purple-50 transition-colors">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
