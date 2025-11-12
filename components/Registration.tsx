"use client"

import type React from "react"

import { useState } from "react"

export default function Registration({ onRegister }: { onRegister: (data: any) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    batch: "",
    field: "",
    degree: "",
    company: "",
    position: "",
    email: "",
    phone: "",
    achievements: "",
  })
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (!formData.name || !formData.batch || !formData.field || !formData.degree || !formData.email) {
      setMessage("Please fill in all required fields")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setMessage("Please enter a valid email address")
      return
    }

    // Create alumni object
    const alumniData = {
      name: formData.name,
      batch: formData.batch,
      field: formData.field,
      achievements: formData.achievements
        .split(",")
        .map((a) => a.trim())
        .filter((a) => a),
      image: "/professional-person.png",
    }

    onRegister(alumniData)
    setMessage("Registration successful! You have been added to the alumni network.")

    // Reset form
    setTimeout(() => {
      setFormData({
        name: "",
        batch: "",
        field: "",
        degree: "",
        company: "",
        position: "",
        email: "",
        phone: "",
        achievements: "",
      })
      setMessage("")
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="registration" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Register as Alumni
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name *"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="text"
              name="batch"
              placeholder="Batch (e.g., 2015) *"
              value={formData.batch}
              onChange={handleChange}
              required
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="text"
              name="field"
              placeholder="Field (e.g., Software Engineering) *"
              value={formData.field}
              onChange={handleChange}
              required
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="text"
              name="degree"
              placeholder="Degree (e.g., B.Tech CSE) *"
              value={formData.degree}
              onChange={handleChange}
              required
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="text"
              name="company"
              placeholder="Current Company / Organization"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="text"
              name="position"
              placeholder="Current Position"
              value={formData.position}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address *"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
            />
            <textarea
              name="achievements"
              placeholder="Achievements (comma separated)"
              value={formData.achievements}
              onChange={handleChange}
              rows={4}
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Register
            </button>
          </form>
          {message && (
            <p
              className={`mt-4 text-center font-semibold ${message.includes("successful") ? "text-green-600" : "text-red-600"}`}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
