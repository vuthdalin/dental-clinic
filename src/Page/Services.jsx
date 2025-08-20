import React from 'react'
import { Heart, ShieldCheck, Smile, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'

// Main service features with icons
const services = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-cyan-500" />,
    title: 'Dental Cleaning',
    desc: 'Professional teeth cleaning for a healthier, brighter smile.'
  },
  {
    icon: <Smile className="w-10 h-10 text-cyan-500" />,
    title: 'Cosmetic Dentistry',
    desc: 'Improve your smile with whitening, veneers, and more.'
  },
  {
    icon: <Heart className="w-10 h-10 text-cyan-500" />,
    title: 'Oral Health Checkups',
    desc: 'Routine exams to detect problems early and keep your mouth healthy.'
  },
  {
    icon: <Stethoscope className="w-10 h-10 text-cyan-500" />,
    title: 'Root Canal Therapy',
    desc: 'Treat infected tooth pulp to relieve pain and save your tooth.'
  }
]

// Price-based services section
const priceServices = [
  { title: "General Dental Care", desc: "Donec et leo a ex sollicitudin egestas in vel mauris congue nisl, pharetra nibh sollicitudin vel eleifend nulla arcu, id ornare dolor elementum at bibendum luctus enim, a porttitor.", price: "$40" },
  { title: "Cosmetic Dentistry", desc: "Donec et leo a ex sollicitudin egestas in vel mauris congue nisl, pharetra nibh sollicitudin vel eleifend nulla arcu, id ornare dolor elementum at bibendum luctus enim, a porttitor.", price: "$40" },
  { title: "Implant Dentistry", desc: "Donec et leo a ex sollicitudin egestas in vel mauris congue nisl, pharetra nibh sollicitudin vel eleifend nulla arcu, id ornare dolor elementum at bibendum luctus enim, a porttitor.", price: "$40" },
  { title: "Advanced Dentistry", desc: "Donec et leo a ex sollicitudin egestas in vel mauris congue nisl, pharetra nibh sollicitudin vel eleifend nulla arcu, id ornare dolor elementum at bibendum luctus enim, a porttitor.", price: "$40" },
  { title: "Dental Implants", desc: "Donec et leo a ex sollicitudin egestas in vel mauris congue nisl, pharetra nibh sollicitudin vel eleifend nulla arcu, id ornare dolor elementum at bibendum luctus enim, a porttitor.", price: "$40" },
  { title: "Dentures", desc: "Donec et leo a ex sollicitudin egestas in vel mauris congue nisl, pharetra nibh sollicitudin vel eleifend nulla arcu, id ornare dolor elementum at bibendum luctus enim, a porttitor.", price: "$40" }
]

const Services = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="AboutUs relative w-full h-[3rem] sm:h-[5rem] xl:h-[6rem]">
        <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 ColorOverlay"></div>
        <div className="left-[5%] sm:left-[12%] lg:left-[13%] xl:left-[16%] absolute inset-0 flex items-center justify-start text-white text-xl sm:text-2xl xl:text-3xl">
          <h1>Services</h1>
        </div>
      </div>

      {/* Intro */}
      <div className="w-[90%] lg:w-[70%] mx-auto text-center mt-10 space-y-4">
        <h2 className="text-2xl font-semibold text-[#22477F]">What We Offer</h2>
        <p className="text-gray-600 text-base sm:text-lg">
          We provide high-quality, affordable dental care and treatments that help you look and feel your best.
        </p>
      </div>

      {/* Services Grid with Icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-[90%] lg:w-[80%] mx-auto mt-10">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-6 shadow-lg rounded-lg text-center space-y-4 hover:shadow-xl transition duration-300">
            <div className="flex justify-center">{service.icon}</div>
            <h3 className="text-lg font-semibold text-[#22477F]">{service.title}</h3>
            <p className="text-sm text-gray-500">{service.desc}</p>
            <Link to="/contact" className="inline-block mt-3 text-cyan-500 hover:underline text-sm font-medium">Book Now</Link>
          </div>
        ))}
      </div>

      {/* Price-Based Service List */}
      <div className="w-[90%] lg:w-[80%] mx-auto my-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {priceServices.map((service, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-lg transition duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-[#223b61]">{service.title}</h3>
              <span className="text-cyan-500 font-semibold">{service.price}</span>
            </div>
            <p className="text-gray-500 text-sm mt-2">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-cyan-50 py-10 text-center">
        <h2 className="text-xl font-semibold text-[#22477F]">Need help choosing the right service?</h2>
        <p className="text-gray-600 mt-2">Our team is ready to guide you. Contact us now!</p>
        <Link to="/contact" className="mt-4 inline-block bg-cyan-500 text-white px-6 py-2 rounded hover:bg-cyan-600 transition">Contact Us</Link>
      </div>
    </div>
  )
}

export default Services
