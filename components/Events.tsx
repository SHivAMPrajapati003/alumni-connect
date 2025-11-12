"use client"

import { useState, useEffect } from "react"

const upcomingEvents = [
  {
    id: 1,
    title: "Tech Summit 2024",
    date: new Date("2024-12-31T18:00:00"),
    location: "Main Auditorium",
    description: "Join us for the biggest tech event of the year featuring keynote speakers from top tech companies.",
    image: "/tech-summit.jpg",
  },
  {
    id: 2,
    title: "Alumni Networking Night",
    date: new Date("2024-12-25T19:00:00"),
    location: "Campus Lawn",
    description: "Connect with fellow alumni over dinner and drinks in a relaxed atmosphere.",
    image: "/networking-dinner.jpg",
  },
  {
    id: 3,
    title: "Career Development Workshop",
    date: new Date("2024-12-20T14:00:00"),
    location: "Conference Hall",
    description: "Learn from industry experts about career growth, skill development, and job opportunities.",
    image: "/workshop-presentation.png",
  },
]

export default function Events({ onEventClick }: { onEventClick: (event: any) => void }) {
  return (
    <section id="events" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Upcoming Events</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} onClick={() => onEventClick(event)} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EventCard({ event, onClick }: any) {
  const [timeLeft, setTimeLeft] = useState("")

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = event.date.getTime() - now

      if (distance < 0) {
        setTimeLeft("Event Started!")
        clearInterval(timer)
        return
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`)
    }, 1000)

    return () => clearInterval(timer)
  }, [event.date])

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300"
    >
      <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{event.title}</h3>
        <p className="text-purple-600 font-semibold mb-2">{event.location}</p>
        <p className="text-gray-600 mb-4">{event.description}</p>
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">Time Remaining</p>
          <p className="text-lg font-bold text-purple-600">{timeLeft}</p>
        </div>
      </div>
    </div>
  )
}
