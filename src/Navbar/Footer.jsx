import { Link } from 'react-router-dom'
import React from 'react'

const Footer = () => {
  return (
   <>
  <footer className="bg-cyan-800 text-gray-300 py-12 px-6">
  <div className="max-w-7xl mx-auto">
   
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-15">
      
      
      <div>
        <h2 className="text-white text-lg font-semibold mb-4">📞 Contact</h2>
        <p className="text-sm mb-3">Quis ipsum ed do eiusmod tempor incididunt adipiscing elit labore et dolore magna.</p>
        <p className="text-sm"><strong>Phone:</strong> 1800 456 7890</p>
        <p className="text-sm"><strong>Email:</strong> info@company.com</p>
      </div>

    
      <div>
        <h2 className="text-white text-lg font-semibold mb-4">📋 Menu</h2>
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm">
          <Link to="/Home" className="hover:text-white">Home</Link>
          <Link to="/About" className="hover:text-white">About Us</Link>
          <Link to="/Services" className="hover:text-white">Services</Link>
          <Link to="/OurTeam" className="hover:text-white">Our Team</Link>
          <Link to="/Blog" className="hover:text-white">Blog</Link>
         
        </div>
      </div>
      <div>
        <h2 className="text-white text-lg font-semibold mb-4">Why us</h2>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm">
          <li className="hover:text-white">Top Location </li>
          <li className="hover:text-white">Special Offers</li>
          <li className="hover:text-white">Professional Doctors</li>
        </ul>
      </div>
      <div>
        <h2 className="text-white text-lg font-semibold mb-4">⚖️ Terms</h2>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm">
          <li className="hover:text-white">Refund Policy </li>
          <li className="hover:text-white">Terms and Conditions</li>
          <li className="hover:text-white">Copy right</li>
         
        </ul>
      </div>

    </div>

   
    <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
      © 2025 Company Name. All rights reserved.
    </div>
  </div>
</footer>





   </>
  )
}

export default Footer
