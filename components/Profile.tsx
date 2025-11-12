"use client"

export default function Profile() {
  const achievements = [
    { title: "Top Performer", description: "Graduated with honors", icon: "🏆" },
    { title: "Research Excellence", description: "Published 5 papers", icon: "📚" },
    { title: "Community Leader", description: "Led 3 major initiatives", icon: "👥" },
  ]

  return (
    <section id="profile" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Your Profile</h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative group">
                <img
                  src="/professional-profile.png"
                  alt="Profile"
                  className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 rounded-full bg-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Your Name</h3>
                <p className="text-xl text-purple-600 font-semibold mb-2">Batch of 2020</p>
                <p className="text-gray-600 mb-4">Computer Science Engineering</p>
                <p className="text-gray-700">
                  Passionate about technology and innovation. Currently working on cutting-edge projects in AI and
                  machine learning.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">{achievement.title}</h4>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
