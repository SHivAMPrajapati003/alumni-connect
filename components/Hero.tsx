"use client"

export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-purple-50 via-blue-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Welcome to Alumni Portal
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect, Network, and Grow with our vibrant alumni community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <EventCard
            title="Tech Summit 2024"
            date="March 15, 2024"
            description="Annual technology conference featuring industry leaders"
            image="/tech-conference.png"
          />
          <EventCard
            title="Alumni Meetup"
            date="March 20, 2024"
            description="Casual networking event for all batches"
            image="/networking-event.png"
          />
          <EventCard
            title="Career Fair"
            date="March 25, 2024"
            description="Connect with top companies and explore opportunities"
            image="/career-fair.jpg"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Featured Alumni</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <AlumniCard
              name="Sarah Johnson"
              batch="2015"
              position="CEO at TechCorp"
              image="/professional-woman-diverse.png"
            />
            <AlumniCard
              name="Michael Chen"
              batch="2012"
              position="Senior Engineer at Google"
              image="/professional-man.jpg"
            />
            <AlumniCard
              name="Priya Sharma"
              batch="2018"
              position="Product Manager at Microsoft"
              image="/professional-woman-tech.jpg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function EventCard({ title, date, description, image }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <img src={image || "/placeholder.svg"} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
        <p className="text-purple-600 font-semibold mb-3">{date}</p>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  )
}

function AlumniCard({ name, batch, position, image }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <img src={image || "/placeholder.svg"} alt={name} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{name}</h3>
        <p className="text-purple-600 font-semibold mb-1">Batch of {batch}</p>
        <p className="text-gray-600">{position}</p>
      </div>
    </div>
  )
}
