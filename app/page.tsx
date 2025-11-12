"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import Events from "@/components/Events"
import Networking from "@/components/Networking"
import Clubs from "@/components/Clubs"
import Registration from "@/components/Registration"
import Profile from "@/components/Profile"
import Footer from "@/components/Footer"
import EventModal from "@/components/EventModal"

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [registeredAlumni, setRegisteredAlumni] = useState<any[]>([])

  useEffect(() => {
    // Load registered alumni from localStorage
    const stored = localStorage.getItem("registeredAlumni")
    if (stored) {
      setRegisteredAlumni(JSON.parse(stored))
    }
  }, [])

  const handleRegister = (alumniData: any) => {
    const newAlumni = [...registeredAlumni, alumniData]
    setRegisteredAlumni(newAlumni)
    localStorage.setItem("registeredAlumni", JSON.stringify(newAlumni))
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Events onEventClick={setSelectedEvent} />
      <Networking registeredAlumni={registeredAlumni} />
      <Clubs />
      <Registration onRegister={handleRegister} />
      <Profile />
      <Footer />
      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
    </main>
  )
}
