"use client"

import { useState, useEffect } from "react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Alumni Portal
          </div>
          <ul className="flex items-center gap-8">
            <li>
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("networking")}
                className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Networking
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("clubs")}
                className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Clubs/Society
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("events")}
                className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Events
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("profile")}
                className="text-gray-700 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                Profile
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("registration")}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
              >
                Register
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
