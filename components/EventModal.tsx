"use client"

import type React from "react"

import { useState } from "react"

export default function EventModal({ event, onClose }: any) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      onClose()
    }, 2000)
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={event.image || "/placeholder.svg"}
            alt={event.title}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center text-gray-700 hover:text-gray-900 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">{event.title}</h2>
          <div className="space-y-3 mb-6">
            <p className="text-gray-600">
              <span className="font-semibold text-purple-600">📅 Date:</span> {event.date.toLocaleDateString()}
            </p>
            <p className="text-gray-600">
              <span className="font-semibold text-purple-600">📍 Location:</span> {event.location}
            </p>
            <p className="text-gray-600">
              <span className="font-semibold text-purple-600">📝 Description:</span> {event.description}
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800 mb-4">RSVP for this Event</h3>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Confirm RSVP
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-green-600 mb-2">RSVP Confirmed!</h3>
              <p className="text-gray-600">We'll send you a confirmation email shortly.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
