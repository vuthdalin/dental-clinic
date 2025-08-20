import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight,Check } from 'lucide-react';

const benefits = [
  {
    title: "Build your style through our amazing Fonticons",
    description: "Lorem ipsum dolor sit amet, consectetur elit non justo in turpis lacinia lobortis at vitae sapien pellentesque at consectetur lacinia.",
  },
  {
    title: "Be creative with our Button Maker",
    description: "Vestibulum massa neque, euismod dignissim dictum vitae augue eu vehicula vestibulum ut erat ut sem odio id interdum justo.",
  },
  {
    title: "Choose your perfect Header type",
    description: "Proin molestie nibh et ipsum imperdiet, cursus lobortis lectus dapibus laoreet, libero et aliquet imperdiet, diam felis dignissim",
  },
  {
    title: "Get discovering to the next level with revolution slider",
    description: "Phasellus vel tincidunt nunc fringilla massa eu massa aliquet feugiat malesuada iaculis consequat eleifend dolor mattis lacus.",
  },
  {
    title: "Use the no. 1 visual builder - WPBakery page builder",
    description: "Etiam et magna tempus, aliquam neque venenatis magna in nulla ligula pellentesque vitae porttitor tortor euismod nunc.",
  },
  {
    title: "Fully customizable to build a stunning website",
    description: "Quisque porttitor ex lorem, sed mollis nulla consectetur sit amet pellentesque nisl lorem nec malesuada accumsan.",
  },
]
const BenefitFeatures = ({title,description})=>(
  <div className='flex '>
    <div>
      <Check className='w-6 h-6 sm:w-6 sm:h-6 lg:w-7 lg:h-7 xl:w-10 xl:h-10 text-cyan-500 inline bg-[#d4fbcf] p-1 sm:p-1 lg:p-1 xl:p-2 rounded-full' strokeWidth={4}/>
    </div>
    <div className='space-y-1 sm:space-y-1 lg:space-y-2 ml-4'>
      <h2 className='text-base sm:text-lg lg:text-lg xl:text-xl text-[#22477F] font-medium'>{title}</h2>
      <p className='text-[0.85rem] sm:text-[0.9rem] lg:text-[0.9rem] xl:text-base text-gray-400'>{description}</p>
    </div>
  </div>
)
const About = () => {
  return (
    <>
    <div>
      <div className="AboutUs relative w-full h-[3rem] sm:h-[5rem]  xl:h-[6rem]">
        {/* Background Image */}
        <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />

        {/* Color Overlay with Blur */}
        <div className="absolute inset-0  ColorOverlay"></div>

        {/* Content on Top */}
        <div className='left-[5%] sm:left-[12%] lg:left-[13%] xl:left-[16%] absolute inset-0 flex items-center justify-start text-white text-xl sm:text-2xl xl:text-3xl '>
          <h1>About us</h1>
        </div>
      </div>


      <div className=' flex flex-col items-center justify-center my-5 sm:my-10 lg:my-15 xl:my-20 gap-6 sm:gap-10 xl:gap-20'>

      {/* Section 1 */}
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:gap-10 xl:gap-15 max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-4 items-center'>
        
        {/* Image */}
        <div>
          <img src="/img10.jpg" alt="Dental Welcome" className="rounded-lg shadow-md w-full" />
        </div>
        
        {/* Text Content */}
        <div className='space-y-4 text-center sm:text-left sm:space-y-2 lg:space-y-6'>
          <h1 className='font-light text-xl  text-[#22477F] sm:text-2xl lg:text-3xl xl:text-4xl'>Welcome to our Dental Clinic</h1>
          <p className='text-sm text-gray-500 sm:text-sm lg:text-base'>
            Our goal is to provide you with personal and advanced dental services for you and your family. With distinguished and respectable dental professionals we will ensure that your smile will be healthy and happy.
          </p>

          <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2 lg:gap-5 text-left'>
            <div className='sm:space-y-2'>
              <h2 className='text-base text-[#22477F] sm:text-lg lg:text-xl'>Who are we?</h2>
              <p className='text-sm text-gray-500 sm:text-sm lg:text-base'>Lorem ipsum quisque porttito mollis amet nisl lorem.</p>
              <a href="#" className='text-cyan-500 text-sm underline'>Read More</a>
            </div>
            <div className='sm:space-y-2'>
              <h2 className='text-base text-[#22477F] sm:text-lg lg:text-xl'>Who are we?</h2>
              <p className='text-sm text-gray-500 sm:text-sm lg:text-base'>Lorem ipsum quisque porttito mollis amet nisl lorem.</p>
              <a href="#" className='text-cyan-400 text-sm underline'>Read More</a>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-10 xl:gap-15 max-w-7xl px-4 sm:px-8 lg:px-10 xl:px-4 items-center'>
        
        {/* Image (on mobile it's below text) */}
        <div className='order-1 sm:order-2'>
          <img src="/img6.jpg" alt="Team of Dentists" className="rounded-lg shadow-md w-full" />
        </div>

        {/* Text Content */}
        <div className='space-y-2 text-center sm:text-left sm:space-y-3 lg:space-y-6 order-2 sm:order-1'>
          <div>
            <h3 className='text-sm text-cyan-400 font-medium sm:text-lg lg:text-xl'>Team of Professionals</h3>
            <h1 className='text-xl text-[#22477F] font-light sm:text-2xl lg:text-3xl xl:text-4xl'>Highly Qualified Dentists</h1>
          </div>
          <p className='text-sm text-gray-500  sm:text-sm lg:text-base'>
            Sed elementum tortor sit amet lacus feugiat aliquam eu euismod dui, sit amet finibus neque quam nisl, euismod vitae sem in, tempor auctor nulla facilisi nunc urna aliquam sapien aliquam auctor ornare molestie ligula sit amet tempor porttitor blandit mattis ex nibh posuere velit posuere.
          </p>
          <Link
            to="/About"
            className="group inline-flex items-center justify-center gap-2 text-cyan-500 text-sm font-medium hover:text-cyan-600 transition"
          >
            <span className="bg-cyan-100 text-cyan-500 group-hover:bg-cyan-400 group-hover:text-white p-2 rounded-full transition-all duration-300">
              <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
            </span>
            <span className="group-hover:text-cyan-500 text-gray-500">Learn more about us</span>
          </Link>
        </div>
      </div>
      </div>


      <div className='mb-10 sm:mb-10 lg:mb-15 xl:mb-30'>
        <div className=' my-7 sm:my-8 lg:my-10 xl:my-20 flex flex-col items-center gap-4'>
          <h3 className='text-sm sm:text-sm lg:text-base xl:text-lg text-cyan-400 bg-cyan-100 inline p-2 px-5 rounded'>Features</h3>
          <h1 className='text-xl sm:text-2xl lg:text-3xl xl:text-3xl font-light text-[#22477F]'>Discover the benefits</h1>
          <p className='w-[90%] sm:w-[60%] lg:w-[50%] text-center text-gray-400 text-[0.85rem] sm:text-[0.9rem] lg:text-[0.9rem] xl:text-base '>Lorem ipsum dolor sit amet consectetur adipiscing elit nulla tempor enim vel erat lacinia quis laoreet urna rutrum eleifend erat non rutrum elementum</p>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 w-[90%] sm:w-[98%]  lg:w-[80%] gap-5 sm:gap-10 lg:gap-10 px-4 sm:px-8 lg:px-8 xl:px-10 mx-auto items-center'>
          {benefits.map((feature, index) => (
            <BenefitFeatures key={index} title={feature.title} description={feature.description} />
          ))}
        </div>
      </div>


      <div className='sm:w-[95%] lg:w-[90%] xl:w-[86%] grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10 lg:gap-12 xl:gap-15 items-center'>
        <img src="/img8.jpg" alt="" />
        <div className='space-y-4 sm:space-y-4 lg:space-y-5 xl:space-y-5 ms-5 w-[95%] sm:ms-0  sm:w-[100%]'>
          <div>
            <h3 className='text-sm text-cyan-400  sm:text-lg lg:text-xl'>Our history</h3>
            <h1 className='font-light text-xl  text-[#22477F] sm:text-2xl lg:text-3xl xl:text-4xl'>How we become the best</h1>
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
            <span className="group-hover:text-cyan-500 text-sm text-gray-400  sm:text-sm lg:text-base">Learn more </span>
          </Link>
        </div>
      </div>
      
    </div>
      
    </>
  )
}

export default About
