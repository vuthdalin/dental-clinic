import { Phone } from 'lucide-react'
import React from 'react'

const Contact = () => {
  return (
    <>
      <div className='w-[100%] relative'>
        <img src="/dental2.jpg" alt="" className='w-[100%]' />
        <div className='bg-white absolute w-[24%] p-5 rounded space-y-4 top-70 left-70'>
          <h2 className='text-2xl font-medium text-[#22477F]'>Call us today!</h2>
          <p className='text-gray-500'>Fill out the form below and we will contact you in the shortest time possible.</p>
          <div className='flex gap-3 text-cyan-500'>
            <Phone />
            <p>800-333-5463</p>
          </div>
        </div>

        <div className='my-10 sm:my-10 lg:my-15 xl:my-20'>
          <div className='mb-4 sm:mb-5 lg:mb-8 xl:mb-10 flex flex-col items-center gap-4'>
            <h3 className='text-sm sm:text-sm lg:text-base xl:text-lg text-cyan-400 bg-cyan-100 inline p-2 px-5 rounded'>Contact us</h3>
            <h1 className='text-xl sm:text-2xl lg:text-3xl xl:text-3xl font-light text-[#22477F]'>Request an Appointment</h1>
            <p className='w-[90%] sm:w-[60%] lg:w-[50%] text-center text-gray-400 text-[0.85rem] sm:text-[0.9rem] lg:text-[0.9rem] xl:text-base'>
              Lorem ipsum dolor sit amet consectetur adipiscing elit nulla tempor enim vel erat lacinia quis laoreet urna rutrum eleifend erat non rutrum elementum
            </p>
          </div>

          <div className='flex justify-center'>
            <form className="max-w-3xl mx-auto p-5 bg-white shadow-lg rounded-lg space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" name="first-name" placeholder="First Name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <input type="text" name="last-name" placeholder="Last Name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>

              <input type="tel" name="phone" placeholder="Phone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

              <input type="email" name="email" placeholder="Email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

              <textarea name="reason" rows="3" placeholder="Reason for Your Visit" required className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="date" name="date" required className="w-full px-4 py-2 border text-gray-400 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
                <input type="time" name="time" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
              </div>
              <div className='space-x-2 text-gray-400'>
                <input type="checkbox" name="" id="" />
                <label htmlFor="">I agree to Terms of Services and Privacy Policy</label>
              </div>
              <div className="text-end">
                <button type="submit" className="bg-cyan-500 hover:bg-cyan-600 cursor-pointer text-white px-10 py-2 rounded-lg">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
