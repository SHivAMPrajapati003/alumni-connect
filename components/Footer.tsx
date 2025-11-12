"use client"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 to-blue-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Alumni Portal</h3>
            <p className="text-purple-200">Connecting generations of excellence</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-purple-200 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#networking" className="text-purple-200 hover:text-white transition-colors">
                  Networking
                </a>
              </li>
              <li>
                <a href="#events" className="text-purple-200 hover:text-white transition-colors">
                  Events
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="text-purple-200">Email: alumni@college.edu</p>
            <p className="text-purple-200">Phone: (555) 123-4567</p>
          </div>
        </div>
        <div className="border-t border-purple-700 pt-8 text-center text-purple-200">
          <p>&copy; 2025 Alumni Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
