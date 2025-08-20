import React from 'react'
import { Search,Menu } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom'
const Header = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
  <>
  
    <div className='flex justify-between items-center  h-22 Header'>
        <div className=' w-130 h-full justify-end flex items-center m-2 lg:w-100'>
          <Link to="/"><img src="/logo.svg" alt="" /></Link>
        </div>
        <div className=' w-200 h-full flex justify-center  items-center'>
          <ul className='hidden lg:flex items-center justify-between gap-6 text-gray-700 cursor-pointer'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/OurTeam">Our Team</Link></li>
            <li><Link to="/Services">Services</Link></li>
            <li><Link to="/Blog">Blog</Link></li>
            <li><Link to="/FAQ">FAQ</Link></li>
            <li><Link to='/ContactUs'>Contact Us</Link></li>
            <li><Search className='w-6 h-5 text-cyan-400'></Search></li>
          </ul>
        </div>
        <div className=' w-140 h-full flex justify-center items-center'>
            <button className='border-2 p-3 px-5 rounded-full  cursor-pointer border-cyan-400 text-black hidden lg:flex items-center justify-between'>Book a Call</button>
        </div>
        
        
        <div className="lg:hidden flex items-center justify-between gap-2">
          <Search className='w-6 h-5 text-cyan-400'></Search>
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="me-2 border px-1/2 rounded  cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
    </div>
    {/* Mobile Menu Dropdown (optional) */}
    {showMobileMenu && (
        <div className="lg:hidden text-gray-700 px-4 py-4 space-y-2  cursor-pointer">
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>About</li>
            <li>Our Team</li>
            <li>Service</li>
            <li>Blog</li>
            <li>FAQ</li>
            <li>Contact Us</li>
          </ul>
          <div className="mt-4">
            <button className="w-full border-2 px-4 py-2 rounded-full border-cyan-400 text-black ">
              Book a Call
            </button>
          </div>
        </div>
      )}
  </>
  )
}

export default Header
