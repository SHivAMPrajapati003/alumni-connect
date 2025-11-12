"use client"

import { useState } from "react"

const defaultAlumni = [
  {
    name: "John Doe",
    batch: "2015",
    field: "Software Engineering",
    achievements: ["Published 3 research papers", "Founded a startup", "Speaker at Tech Conferences"],
    image: "/professional-man.jpg",
  },
  {
    name: "Jane Smith",
    batch: "2016",
    field: "Data Science",
    achievements: ["Lead Data Scientist at Amazon", "AI Research Contributor", "Kaggle Grandmaster"],
    image: "/professional-woman-data.jpg",
  },
  {
    name: "Alex Kumar",
    batch: "2014",
    field: "Product Management",
    achievements: ["VP of Product at Startup", "TEDx Speaker", "Mentor to 50+ students"],
    image: "/professional-man-business.png",
  },
]

export default function Networking({ registeredAlumni }: { registeredAlumni: any[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const allAlumni = [...defaultAlumni, ...registeredAlumni]

  const filteredAlumni = allAlumni.filter(
    (alumni) =>
      alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumni.batch.includes(searchTerm) ||
      alumni.field.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <section id="networking" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Alumni Network</h2>
        <div className="max-w-2xl mx-auto mb-12">
          <input
            type="text"
            placeholder="Search by name, batch, or field..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-4 rounded-full border-2 border-purple-200 focus:border-purple-500 focus:outline-none text-lg shadow-lg"
          />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAlumni.map((alumni, index) => (
            <AlumniCard key={index} alumni={alumni} />
          ))}
        </div>
      </div>
    </section>
  )
}

function AlumniCard({ alumni }: any) {
  const [showAchievements, setShowAchievements] = useState(false)

  return (
    <div
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
      onMouseEnter={() => setShowAchievements(true)}
      onMouseLeave={() => setShowAchievements(false)}
    >
      <div className="flex items-center gap-4 mb-4">
        <img
          src={alumni.image || "/placeholder.svg"}
          alt={alumni.name}
          className="w-20 h-20 rounded-full object-cover border-4 border-purple-200"
        />
        <div>
          <h3 className="text-xl font-bold text-gray-800">{alumni.name}</h3>
          <p className="text-purple-600 font-semibold">Batch of {alumni.batch}</p>
          <p className="text-gray-600">{alumni.field}</p>
        </div>
      </div>
      {showAchievements && (
        <div className="mt-4 p-4 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg animate-fade-in">
          <h4 className="font-bold text-gray-800 mb-2">Achievements:</h4>
          <ul className="space-y-1">
            {alumni.achievements.map((achievement: string, idx: number) => (
              <li key={idx} className="text-sm text-gray-700">
                • {achievement}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
