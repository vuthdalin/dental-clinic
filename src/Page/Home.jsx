import React from 'react'
import { Check } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Link } from 'react-router-dom';
const services = [
  { img: "/GeneralDentalCare.png", title: "General Dental Care" },
  { img: "/DentalOrthodontics.png", title: "Dental Orthodontics" },
  { img: "/DentalImplants.png", title: "Dental Implants" },
  { img: "/AdvancedDentistry.png", title: "Advanced Dentistry" },
  { img: "/TeethWhitening.png", title: "Teeth Whitening" },
  { img: "/CrownsandBridges.png", title: "Crowns and Bridges" },
  { img: "/EmergencyProcedures.png", title: "Emergency Procedures" },
  { img: "/DentalVeneers.png", title: "Dental Veneers" },
];

const ServiceCard = ({ img, title }) => (
  <div className='w-full h-full bg-blue-50 rounded flex flex-col justify-center items-center p-2 sm:p-3 lg:p-7'>
    <img src={img} alt={title} className='w-[25%] sm:w-[33%] lg:w-[38%] xl:w-[35%] object-contain' />
    <h1 className='text-[10px] sm:text-[12px] lg:text-lg text-gray-600 font-bold text-center'>{title}</h1>
  </div>
);


const Home = () => {
  return (
    <>
      <div>
        <div className="Banner relative">
          {/* Banner Image */}
          <img src="/banner.jpg" alt="" className=" w-full h-[300px] sm:h-auto object-cover" />

          {/* Banner Text */}
          <div className="BannerText absolute top-13 sm:top-15 md:top-13 lg:top-30 xl:top-33 left-8 sm:left-16 md:left-24 lg:left-48 w-[70%] sm:w-[60%] sm:space-y-1 md:w-[50%] md:space-y-2 lg:w-[30rem] lg:space-y-5 xl:w-[42rem] space-y-2">
            <h1 className='text-md sm:text-1xl md:text-[23px] lg:text-4xl xl:text-5xl font-bold text-blue-900 leading-tight '>
              LEADERS IN WORLD-CLASS DENTAL CARE
            </h1>
            <p className='text-[12px] sm:text-[15px] md:text-[17px] lg:text-xl text-gray-400 w-[80%] sm:w-[80%] md:w-[80%] lg:w-[60%]'>
              We providing a affordable, high quality and comprehensive dental care
            </p>
            <Link to="/ContactUs" className="BannerButton bg-cyan-400 py-2 px-6 md:py-3 md:px-6   md:text-[17px] lg:text-xl sm:px-6 text-sm sm:text-[15px]e cursor-pointer text-white rounded-full hover:bg-cyan-500 transition">
              Make an Appointment
            </Link>
          </div>

          {/* Bottom Banner Info */}
          <div className='bg-cyan-500 h-20 opacity-60 flex items-center justify-center text-white absolute bottom-0 left-0 right-0 px-4 text-center'>
            <h1 className='text-sm sm:text-base md:text-xl'>
              You can call us at 078 743 924 / Mon - Fri / 9am - 8pm / <span className='font-bold'>Call Now</span>
            </h1>
          </div>
        </div>

        <div className='DentalCare w-full h-full'>
          <div className='p-3 sm:p-10 sm:pb-8 lg:p-15 lg:pb-10 text-center'>
            <h1 className='text-[15px] sm:text-2xl lg:text-3xl py-1 sm:py-2'>Complete Dental Care</h1>
            <p className='text-gray-400 text-[12px] lg:text-lg'>We strive to provide our patients with comprehensive, compassionate dental care.</p>
          </div>
          <div className='w-[80%] h-full mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-6 sm:space-y-2'>
          {services.map((service, index) => (
            <ServiceCard key={index} img={service.img} title={service.title} />
          ))}
          </div>
          <h1 className='text-center p-5 sm:p-8 lg:p-14 text-gray-500 text-[12px] sm:text-sm lg:text-lg'>You can view all services <Link to="/Service" className='text-black'>here</Link></h1>

        </div>


        <div className="RecentNew relative w-full sm:h-[420px] lg:h-[550px] xl:h-[620px] h-[250px] ">
          
          {/* Background Image */}
          <img src="/recentNewBG.jpg" alt="Dental Banner" className="w-full h-full object-cover" />

          {/* Color Overlay with Blur */}
          <div className="absolute inset-0 ColorOverlay "></div>

          {/* Cards on top */}
          <div className="absolute inset-0 flex-row justify-center items-center">
            <div>
              <h1 className='text-center text-white sm:text-2xl sm:p-5 lg:text-3xl lg:p-10 pb-0 p-2'>Recent News</h1>
            </div>
          
            <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-9  w-[90%] max-w-7xl mx-auto sm:mt-2 lg:mt-5 mt-2">
              <div>
                <img src="/blog1-1.jpg" alt="" className='' />
                <h1 className='text-[11px] text-white sm:text-[16px] lg:text-xl pt-1 sm:pt-2 sm:pb-1 lg:pt-4 lg:pb-2'>10 natural ways to whiten teeth in a helthy way</h1>
                <p className='text-[8px] sm:text-[12px] lg:text-sm text-green-50'>April 9, 2025 | No Comments</p>
              </div>
              <div>
                <img src="/blog2-1.jpg" alt="" />
                <h1 className='text-[11px] text-white sm:text-[16px] lg:text-xl pt-1 sm:pt-2 sm:pb-1 lg:pt-4 lg:pb-2'>Seven causes of a green tongue that causes teeth problems</h1>
                <p className='text-[8px] sm:text-[12px] lg:text-sm text-green-50'>April 9, 2025 | No Comments</p>
              </div>
              <div>
                <img src="/blog3-1.jpg" alt="" />
                <h1 className='text-[11px] text-white sm:text-[16px] lg:text-xl pt-1 sm:pt-2 sm:pb-1 lg:pt-4 lg:pb-2'>What is the best kind of toothpaste to use?</h1>
                <p className='text-[8px] sm:text-[12px] lg:text-sm text-green-50'>April 9, 2025 | No Comments</p>
              </div>
            </div>
            <div className='flex justify-center items-center xl:mt-12 lg:mt-10 sm:mt-8 mt-4'>
              <button className='text-[10px] sm:text-lg py-1 px-3 bg-white border-1 sm:px-5 sm:py-1 lg:px-9 text-cyan-500 border-cyan-300 lg:py-3 rounded-full '>More News</button>
            </div>
          </div>
        </div>


        <div className='h-[280px] sm:h-full w-[85%] sm:w-[90%] lg:w-[80%] grid gap-2 sm:gap-3 lg:gap-5 xl:gap-10 grid-cols-1 sm:grid-cols-2 mx-auto  rounded-lg mt-6 sm:mt-12 lg:mt-15 xl:mt-20'>
          <div className=' my-auto xl:space-y-6 lg:space-y-4 sm:space-y-2'>
            <h1 className='text-indigo-900 text-sm sm:text-xl lg:text-2xl xl:text-4xl font-medium '>The benefit of choosing professional teeth whitening</h1>
            <p className='text-gray-500 text-[10px] sm:text-[13px] lg:text-[15px] xl:text-lg'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt ut labore et dolore magna aliqua ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ipsum dolor sit.</p>
            <ul className='text-[10px] sm:text-[13px] lg:text-[15px] xl:text-lg'>
            <li className='flex gap-1 sm:gap-3 text-gray-500'><Check className='size-3 sm:size-4 lg:size-5 text-green-400' strokeWidth={3}/><p>You can achieve long-lasting results.</p></li>
            <li className='flex gap-1 sm:gap-3 text-gray-500'><Check className='size-3 sm:size-4 lg:size-5 text-green-400' strokeWidth={3}/><p>Brighten the teeth multiple shades in less than an hour.</p></li>
            <li className='flex gap-1 sm:gap-3 text-gray-500'><Check className='size-3 sm:size-4 lg:size-5 text-green-400' strokeWidth={3}/><p>A safe and effective solution for whiter teeth.</p></li>
            </ul>
          </div>
          <div className=''>
            <img src="/benefit.jpg" alt="" className='h-[45%] w-full object-contain sm:h-full' />
          </div>
        </div>

        <div className="bg-teal-50 py-5 sm:py-8 lg:py-10 xl:py-16 mt-0 sm:mt-10 lg:mt-17 ">
          <div className="w-[85%] sm:w-[90%] lg:w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-8 rounded-lg">
            
            {/* Left Column - General Dentistry */}
            <div className="space-y-3 sm:space-y-4 lg:space-y-6 xl:space-y-8 my-auto">
              <h1 className="text-indigo-900 text-sm sm:text-xl lg:text-2xl xl:text-4xl font-medium">
                General Dentistry
              </h1>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
                Lorem ipsum dolor sit amet adipiscing elit, eiusmod tempor incididunt ut labore et dolore magna aliqua ipsum suspendisse ultrices gravida.
              </p>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
                Quis ipsum ed do eiusmod tempor incididunt adipiscing elit labore et dolore magna. Suspendisse ultrices viverra maecenas accumsan lacus vel facilisis. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            {/* Middle Column - Cards */}
            <div className="space-y-5">
              <div className="bg-white rounded-lg p-3 sm:p-5 lg:p-6 xl:p-7 space-y-1.5 sm:space-y-3 shadow-md">
                <h2 className="text-indigo-900 font-medium text-sm sm:text-lg lg:text-xl">
                  Emergency Dentistry
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
                  Risus commodo viverra maecenas accumsan lacus vel facilisis.
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-5 lg:p-6 xl:p-7  space-y-1.5 sm:space-y-3 shadow-md">
                <h2 className="text-indigo-900 font-medium text-sm sm:text-lg lg:text-xl">
                  Tooth Extractions
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
                  Risus commodo viverra maecenas accumsan lacus vel facilisis.
                </p>
              </div>
            </div>

            {/* Right Column - Cards */}
            <div className="space-y-5">
              <div className="bg-white rounded-lg p-3 sm:p-5 lg:p-6 xl:p-7  space-y-1.5 sm:space-y-3 shadow-md">
                <h2 className="text-indigo-900 font-medium text-sm sm:text-lg lg:text-xl">
                  Emergency Dentistry
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
                  Risus commodo viverra maecenas accumsan lacus vel facilisis.
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-5 lg:p-6 xl:p-7  space-y-1.5 sm:space-y-3 shadow-md">
                <h2 className="text-indigo-900 font-medium text-sm sm:text-lg lg:text-xl">
                  Tooth Extractions
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
                  Risus commodo viverra maecenas accumsan lacus vel facilisis.
                </p>
              </div>
            </div>

          </div>
        </div>



        <div className="Testimonials relative w-full h-[27rem] sm:h-[32rem] lg:h-[30rem] xl:h-[500px]">
          {/* Background Image */}
          <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />

          {/* Color Overlay with Blur */}
          <div className="absolute inset-0  ColorOverlay"></div>

          {/* Content on Top */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white px-4">
            
            {/* Title */}
            <h1 className="text-center text-white text-lg sm:text-2xl lg:text-3xl xl:text-4xl font-semibold mb-4 sm:mb-6">
              Testimonials
            </h1>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-9 w-full max-w-6xl px-4 sm:px-6">
              
              {/* Card 1 */}
              <div className="flex items-start bg-white/10 p-4 sm:p-5 rounded-lg backdrop-blur-sm">
                <img src="/team8.jpg" alt="John Doe" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
                <div className="ml-3 sm:ml-5 space-y-1 sm:space-y-2">
                  <h2 className="text-sm sm:text-lg lg:text-xl font-semibold text-white">John Doe</h2>
                  <p className="text-[10px] sm:text-sm lg:text-base text-green-50">
                    Sed elementum tortor sit amet lacus feugiat eu euismod dui, sit amet finibus neque.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex items-start bg-white/10 p-4 sm:p-5 rounded-lg backdrop-blur-sm">
                <img src="/team14.jpg" alt="Jane Smith" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
                <div className="ml-3 sm:ml-5 space-y-1 sm:space-y-2">
                  <h2 className="text-sm sm:text-lg lg:text-xl font-semibold text-white">Jane Smith</h2>
                  <p className="text-[10px] sm:text-sm lg:text-base text-green-50">
                    Euismod vitae sem auctor. Sit amet finibus neque quam nisl vitae.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex items-start bg-white/10 p-4 sm:p-5 rounded-lg backdrop-blur-sm">
                <img src="/team16.jpg" alt="Michael Lee" className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover" />
                <div className="ml-3 sm:ml-5 space-y-1 sm:space-y-2">
                  <h2 className="text-sm sm:text-lg lg:text-xl font-semibold text-white">Michael Lee</h2>
                  <p className="text-[10px] sm:text-sm lg:text-base text-green-50">
                    Tortor sit amet lacus feugiat eu euismod dui, finibus neque quam nisl.
                  </p>
                </div>
              </div>
            </div>

            {/* Button */}
            <div className="mt-4 sm:mt-6 lg:mt-10">
              <Link to="/ContactUs" className="text-[12px] sm:text-lg py-1 px-3 bg-white border-1 sm:px-5 sm:py-1 lg:px-9 text-cyan-500 border-cyan-300 lg:py-3 rounded-full ">
                Make an Appointment
              </Link>
            </div>

          </div>
        </div>

        <div className="sm:shadow-lg mb-10">
          <div className='grid  sm:grid-cols-2 '>
            <div className=''>
              <img src="/content-img-4.jpg" alt="" className='w-[85%] mx-auto sm:w-full sm:mx-0' />
            </div>
            <div className="space-y-2 sm:space-y-2 lg:space-y-6 xl:space-y-8 my-auto mx-auto sm:mx-0 w-[85%] sm:w-[95%] lg:w-[90%] xl:w-[80%]  sm:ps-6 lg:ps-10 xl:ps-15">
              <h1 className="text-indigo-900 text-sm sm:text-xl lg:text-2xl xl:text-4xl font-medium">
              Certified Dentist Doctors
              </h1>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt ut labore et dolore magna aliqua ipsum suspendisse ultrices gravida. Risus commodo viverra.
              </p>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg mb-2 lg:mb-0">
              Quis ipsum ed do eiusmod tempor incididunt adipiscing elit labore et dolore magna. suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
              </p>
            </div>
          </div>
          <div className=' grid sm:grid-cols-2'>
            <div className='sm:order-2 '>
              <img src="/dental-room.jpg" alt="" className='w-[85%] mx-auto sm:w-full sm:mx-0'/>
            </div>
            <div className="sm:order-1 space-y-2 sm:space-y-2 lg:space-y-6 xl:space-y-8 my-auto w-[85%] mx-auto  sm:ml-auto sm:w-[95%]  lg:w-[90%] xl:w-[85%]  sm:pe-3 lg:pe-10 xl:pe-15 ">
              <h1 className="text-indigo-900 text-sm sm:text-xl lg:text-2xl xl:text-4xl font-medium">
              Friendly Medical Environment
              </h1>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt ut labore et dolore magna aliqua ipsum suspendisse ultrices gravida. Risus commodo viverra.
              </p>
              <p className="text-gray-500 text-xs sm:text-sm lg:text-base xl:text-lg">
              Quis ipsum ed do eiusmod tempor incididunt adipiscing elit labore et dolore magna. suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
              </p>
            </div>
          </div>
        </div>
        
        <div className='w-[80%] mx-auto text-indigo-900'>
          <h1 className='text-center text-sm sm:text-xl lg:text-2xl xl:text-4xl  font-medium py-1 sm:py-2 lg:py-6 xl:py-10 '>Meet Our Doctors</h1>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            
            breakpoints={{
              320: {
                slidesPerView: 2,
                spaceBetween:0
              },
              640: {
                slidesPerView: 4,
                spaceBetween:4
              },
              1024: {
                slidesPerView: 4,
                spaceBetween:30
              },
            }}
            className="mySwiper"
          >
            <SwiperSlide className=''>
              <div className="rounded-lg p-5 text-center">
                <img src="/dent1.jpg" alt="" className='rounded-full hover:scale-105 transform transition duration-300' />
                <h2 className='text-[13px] sm:text-sm lg:text-lg xl:text-xl font-medium mt-4'>Jonh Boes</h2>
                <p className='text-gray-400 text-[10px] sm:text-xs lg:text-sm xl:text-base'>Dentist</p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-lg p-5 text-center">
                <img src="/dent2.jpg" alt="" className='rounded-full hover:scale-105 transform transition duration-300' />
                <h2 className='text-[13px] sm:text-sm lg:text-lg xl:text-xl font-medium mt-4'>Kelly Hudson</h2>
                <p className='text-gray-400 text-[10px] sm:text-xs lg:text-sm xl:text-base'>Dentist specialist</p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-lg p-5 text-center">
                <img src="/dent3.jpg" alt="" className='rounded-full hover:scale-105 transform transition duration-300' />
                <h2 className='text-[13px] sm:text-sm lg:text-lg xl:text-xl font-medium mt-4'>Jane Arres</h2>
                <p className='text-gray-400 text-[10px] sm:text-xs lg:text-sm xl:text-base'>Dentist Assistant</p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-lg p-5 text-center">
                <img src="/dent4.jpg" alt="" className='rounded-full hover:scale-105 transform transition duration-300' />
                <h2 className='text-[13px] sm:text-sm lg:text-lg xl:text-xl font-medium mt-4'>Alice Monor</h2>
                <p className='text-gray-400 text-[10px] sm:text-xs lg:text-sm xl:text-base'>Dentist hygienist</p>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="rounded-lg p-5 text-center">
                <img src="/dent5.jpg" alt="" className='rounded-full hover:scale-105 transform transition duration-300' />
                <h2 className='text-[13px] sm:text-sm lg:text-lg xl:text-xl font-medium mt-4'>Ben Grey</h2>
                <p className='text-gray-400 text-[10px] sm:text-xs lg:text-sm xl:text-base'>Dentist</p>
              </div>
            </SwiperSlide>
           
          </Swiper>
            
        </div>


        <div className='Appointment relative w-full h-[15rem] sm:h-[18rem] lg:h-[25rem] xl:h-[32rem] sm:mt-15 lg:mt-25'>
          <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0  ColorOverlay"></div>
          <img src="/dent3-removebg-preview.png" alt="" className='absolute  inset-0 left-5 top-10 sm:left-28  xl:left-40  w-40 sm:w-65 lg:w-100 xl:w-125'/>
          <div className='left-[42%] sm:left-[45%]  xl:left-[43%] top-[-10%]  xl:top-[-20%] text-xs sm:text-sm  lg:text-xl xl:text-3xl absolute sm:space-y-1 lg:space-y-3  inset-0 flex flex-col justify-center  text-white px-4 text-'>
            <h1  className='font-bold '>Dr. Jane Doe</h1>
            <h1 className='font-light'>You can call us at <span className='font-bold'>012 456 578 </span> Mon - Fri </h1>
            <h1 className='font-light '>9am - 8pm  <span className='font-bold'> Call Now</span> </h1>
          </div>
          <div className='shadow-xl rounded-xl grid sm:grid-cols-2 absolute inset-0 mx-auto top-[80%] lg:top-[85%]  xl:top-100  bg-white px-4 w-[80%] h-[170%] sm:h-[100%] sm:w-[85%] lg:w-[75%] lg:h-[90%]'>
            <div className='px-2 pt-4 sm:py-5 sm:px-2 lg:py-8 lg:px-2  xl:px-10  xl:py-15 space-y-2 sm:space-y-1 lg:space-y-3 xl:space-y-5'>
              <h1 className='text-indigo-900 sm:text-xl lg:text-2xl xl:text-3xl'>Make an Appointment</h1>
              <p className='text-gray-500 text-xs sm:text-sm lg:text-base'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt ut labore et dolore magna aliqua ipsum suspendisse ultrices gravida. Risus commodo viverra.</p>
              <h2 className=' text-indigo-700 text-sm sm:text-base lg:text-lg '>Contact</h2>
              <p className='text-gray-500  text-xs sm:text-sm lg:text-base'>+01 800 123 4568 <br />+01 800 123 4567</p>
              <Link to="/">Read more </Link>
            </div>
            <div className='px-2 sm:p-5 lg:py-10 lg:px-2 xl:p-15'>
              <form action="" className='space-y-3 sm:space-y-3 lg:space-y-3 xl:space-y-8 text-sm sm:text-base'>
                <div className='grid  grid-cols-2 gap-3 sm:gap-5'>
                  <input type="text" name="name" id="" placeholder='Full Name' className='border-gray-300 border p-1 sm:p-2 lg:p-3 lg:px-5 rounded'/>
                  <input type="date" name="date" id="" placeholder='13-03-2025' className='border-gray-300 border p-1  sm:p-2 lg:p-3 lg:px-5 text-gray-500 rounded'/>
                </div>
                <div className='grid grid-cols-2 sm:grid-cols-1 gap-3'>
                  <input type="phone" name="phone" id="" placeholder='Phone' className='border-gray-300 border   p-1 sm:p-2 lg:p-3 lg:px-5 rounded'/>
                  <input type="email" name="email" id="" placeholder='Email' className='border-gray-300 border  p-1 sm:p-2 lg:p-3 lg:px-5 rounded'/>
                </div>
                <div className='flex text-xs sm:text-sm space-x-2 text-gray-400 lg:text-base'>
                  <input type="checkbox" />
                  <p>I agree to Terms of Services and Privacy Policy</p>
                </div>
                <div>
                  <button type='submit' className='bg-cyan-400 cursor-pointer text-white p-2  lg:p-4 lg:px-8 rounded'>Submit</button>
                </div>
                
               
              </form>
            </div>
          </div>

        </div>
        
        
        <div className='w-full h-[250px] sm:h-[300px] lg:h-[400px] xl:h-[500px] mt-100 sm:mt-75 lg:mt-90 xl:mt-100'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107160.74432765144!2d-96.97187662124632!3d32.93058835042547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c20db356fbbb7%3A0xb295db5932a222d6!2sVictoria&#39;s%20Secret%20%26%20PINK%20by%20Victoria&#39;s%20Secret!5e0!3m2!1sen!2skh!4v1751358587300!5m2!1sen!2skh" 
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        </div>
       

              
              





            

        
      </div>
    </>
  )
}

export default Home
