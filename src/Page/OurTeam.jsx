import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Check } from 'lucide-react';


const OurTeam = () => {
  return (
    <>
      <div>
        <div className="OurTeam relative w-full h-[3rem] sm:h-[5rem]  xl:h-[6rem]">
          {/* Background Image */}
          <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />

          {/* Color Overlay with Blur */}
          <div className="absolute inset-0  ColorOverlay"></div>

          {/* Content on Top */}
          <div className='left-[5%] sm:left-[12%] lg:left-[13%] xl:left-[16%] absolute inset-0 flex items-center justify-start text-white text-xl sm:text-2xl xl:text-3xl '>
            <h1>Our Team</h1>
          </div>
        </div>


        <div className='mx-auto my-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:gap-10 xl:gap-15 max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-4 items-center'>
          
          {/* Image */}
          <div>
            <img src="/img5.jpg" alt="Dental Welcome" className="rounded-lg shadow-md w-full" />
          </div>
          
          {/* Text Content */}
          <div className='space-y-4 text-center sm:text-left sm:space-y-2 lg:space-y-6'>
            <h1 className='font-light text-xl  text-[#22477F] sm:text-2xl lg:text-3xl xl:text-4xl'>Your story is our story</h1>
            <p className='text-sm text-gray-500 sm:text-sm lg:text-base'>
              Lorem ipsum dolor sit amet, adipiscing elit nulla sit amet porta turpis, in gravida metus. Sed elementum metus id enim lacinia condimentum. Vivamus ac metus porttitor, mattis risus eget, convallis nibh eu nulla a mauris feugiat eu fringilla leo, ac laoreet magna id justo ac lorem dictum tristique sit amet id mi.
            </p>
            <p className='text-sm text-gray-500 sm:text-sm lg:text-base'>
            Maecenas et eros a nibh ultricies tempor nullam facilisis lorem sed nisl pulvinar, vitae porta est accumsan. In tincidunt tempor risus tristique vestibulum dolor sit amet aenean augue elit convallis ac augue.
            </p>
            

            
          </div>
        </div>

        <div className='my-5 sm:my-10 lg:my-20 flex flex-col items-center gap-4'>
          <div className='flex flex-col items-center gap-1'>
            <h3 className='text-sm text-cyan-400 sm:text-lg lg:text-xl '>Meet Our Doctors</h3>
            <h1 className='text-xl sm:text-2xl lg:text-3xl xl:text-3xl font-light text-[#22477F]'>Team of Professionals</h1>
          </div>
          <p className='w-[90%] sm:w-[60%] lg:w-[50%] text-center text-gray-400 text-[0.85rem] text-sm  sm:text-sm lg:text-base '>Lorem ipsum dolor sit amet consectetur adipiscing elit nulla tempor enim vel erat lacinia quis laoreet urna rutrum eleifend erat non rutrum elementum</p>
          <div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-10 xl:gap-15 max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-4 sm:mt-3 lg:mt-5 xl:mt-8'>
            <div className='flex flex-col items-center gap-3'>
              <div className="w-full rounded-lg overflow-hidden shadow-md">
                <div className="w-full h-full">
                  <img 
                    src="/dent3.jpg" 
                    alt="Doctor 1" 
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                  />
                </div>
              </div>
              <div>
                <h1 className='text-center text-[#22477F] font-medium mt-2 sm:text-lg lg:text-xl'>Alice Moor</h1>
                <p className='text-center text-sm text-gray-500 sm:text-sm lg:text-base'>Dental hygienist</p>
              </div>
            </div>
            <div className='flex flex-col items-center gap-3'>
              <div className="w-full rounded-lg overflow-hidden shadow-md">
                <div className="w-full h-full">
                  <img 
                    src="/dent2.jpg" 
                    alt="Doctor 1" 
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                  />
                </div>
              </div>
              <div>
                <h1 className='text-center text-[#22477F] font-medium mt-2 sm:text-lg lg:text-xl'>Kelly Hudson</h1>
                <p className='text-center text-sm text-gray-500 sm:text-sm lg:text-base'>Dental Specialist</p>
              </div>
            </div>
            <div className='flex flex-col items-center gap-3'>
              <div className="w-full rounded-lg overflow-hidden shadow-md">
                <div className="w-full h-full">
                  <img 
                    src="/dent4.jpg" 
                    alt="Doctor 1" 
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                  />
                </div>
              </div>
              <div>
                <h1 className='text-center text-[#22477F] font-medium mt-2 sm:text-lg lg:text-xl'>Ben Grey</h1>
                <p className='text-center text-sm text-gray-500 sm:text-sm lg:text-base'>Dentist</p>
              </div>
            </div>
            <div className='flex flex-col items-center gap-3'>
              <div className="w-full rounded-lg overflow-hidden shadow-md">
                <div className="w-full h-full">
                  <img 
                    src="/dent3.jpg" 
                    alt="Doctor 1" 
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                  />
                </div>
              </div>
              <div>
                <h1 className='text-center text-[#22477F] font-medium mt-2 sm:text-lg lg:text-xl'>Jane Arras</h1>
                <p className='text-center text-sm text-gray-500 sm:text-sm lg:text-base'>Dental Assistant</p>
              </div>
            </div>

           
           
            

          </div>
        </div>


        <div className='sm:w-[95%] lg:w-[90%] xl:w-[86%] grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10 lg:gap-12 xl:gap-15 items-center'>
          <img src="/img10-right.jpg" alt="" />
          <div className='space-y-4 sm:space-y-4 lg:space-y-5 xl:space-y-5 ms-5 w-[95%] sm:ms-0  sm:w-[100%]'>
            <div>
              <h3 className='text-sm text-cyan-400  sm:text-lg lg:text-xl'>Quality equipment</h3>
              <h1 className=' text-xl  text-[#22477F] sm:text-2xl lg:text-3xl xl:text-4xl'>Certificated and high quality dental equipment</h1>
            </div>
            <p className='text-sm text-gray-400  sm:text-sm lg:text-base'>
              Sed elementum tortor sit amet lacus feugiat aliquam eu euismod dui, sit amet finibus neque quam nisl, euismod vitae sem in, tempor auctor nulla facilisi nunc urna aliquam sapien aliquam auctor ornare molestie ligula sit amet tempor porttitor blandit mattis ex nibh posuere velit posuere.
            </p>
            <Link
              to="/About"
              className="group inline-flex items-center justify-center gap-2 text-cyan-500 text-sm font-medium hover:text-cyan-600 transition"
            >
              <span className="bg-cyan-100 text-cyan-500 group-hover:bg-cyan-400 group-hover:text-white p-2 rounded-full transition-all duration-300">
                <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <span className="group-hover:text-cyan-500 text-sm text-gray-400  sm:text-sm lg:text-base">Learn more about us </span>
            </Link>
          </div>
        </div>


        

        
        




        
      </div>
      
    </>
  )
}

export default OurTeam
