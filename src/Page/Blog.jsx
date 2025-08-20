import { ChevronRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../Component/Sidebar'

const contentBlog=[
  {
    id:1,
    img:"/blog1-1-720x461.jpg",
    title:"10 natural ways to whiten teeth in a helthy way",
    date:"April 9, 2018 No Comments",
    description:"Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",

  },
  {
    id:2,
    img:"/blog2-1.jpg",
    title:"Seven causes of a green tongue that causes teeth problems",
    date:"April 9, 2018 No Comments",
    description:"Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
  },
  {
    id:3,
    img:"/blog3-1-720x461.jpg",
    title:"What is the best kind of toothpaste to use?",
    date:"April 6, 2018 No Comments",
    description:"Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…"
  },
  {
    id:4,
    img:"/blog4-2-720x461.jpg",
    title:"Everything you need to know about jaw pain",
    date:"April 6, 2018 No Comments",
    description:"Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…"
  },
  {
    id:5,
    img:"/blog6-2-720x461.jpg",
    title:"How to treat a loose tooth in adults",
    date:"April 6, 2018 No Comments",
    description:"Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…"
  },
  {
    id:6,
    img:"/blog7-720x461.jpg",
    title:"Everything you need to know about a dead tooth",
    date:"April 6, 2018 No Comments",
    description:"Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…"
  }
]
const ContentBlog =({id,img,title,date,description}) =>(
  <div className='shadow-lg '>
    <Link to={`/BlogDetail/${id}`}>
      <img src={img} alt="" />
    </Link>
    <div className='py-2 sm:py-3 lg:py-4 xl:py-8 mx-auto w-[90%] sm:w-[85%] space-y-2  lg:space-y-3 xl:space-y-4'>
      <h2 className='sm:text-base lg:text-lg xl:text-xl font-medium   text-[#22477F]'>{title}</h2>
      <p className='text-gray-500 text-[0.7rem] sm:text-[0.8rem] lg:text-[0.8rem] xl:text-sm'>{date}</p>
      <p className='text-gray-500 text-[0.8rem] sm:text-[0.88rem] lg:text-[0.9rem] xl:text-base '>{description}</p>
      <Link
        to={`/BlogDetail/${id}`}
        className="group inline-flex items-center justify-center gap-2 text-cyan-500 text-sm font-medium hover:text-cyan-600 transition"
      >
        <span className="bg-cyan-100 text-cyan-500 group-hover:bg-cyan-400 group-hover:text-white p-2 rounded-full transition-all duration-300">
          <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
        </span>
        <span className="group-hover:text-cyan-500 text-sm text-gray-400  sm:text-sm lg:text-base">Learn more </span>
      </Link>
    </div>
    
  </div>
)
const Blog = () => {
  return (
    <>
      <div >
        <div className="AboutUs relative w-full h-[3rem] sm:h-[5rem]  xl:h-[6rem]">
          {/* Background Image */}
          <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />

          {/* Color Overlay with Blur */}
          <div className="absolute inset-0  ColorOverlay"></div>

          {/* Content on Top */}
          <div className='left-[5%] sm:left-[12%] lg:left-[13%] xl:left-[16%] absolute inset-0 flex items-center justify-start text-white text-xl sm:text-2xl xl:text-3xl '>
            <h1>Blog</h1>
          </div>
        </div>
        <div className='mx-auto w-[88%] sm:w-[90%] lg:w-[85%] xl:w-[80%] my-4 sm:my-6 lg:my-10 xl:my-20  sm:flex sm:gap-5 lg:gap-8 xl:gap-10'>
          <div className='grid grid-cols-1 sm:grid-cols-2 sm:w-[72%] lg:w-[75%] xl:w-[70%] gap-3 sm:gap-4 lg:gap-5 xl:gap-10'>
          {contentBlog.map((blog)=>(
            <ContentBlog key={blog.id} id={blog.id}  img={blog.img} title={blog.title}  date={blog.date} description={blog.description}></ContentBlog>
          )) 
          }
          </div>
          <div className='sm:w-[28%] lg:w-[25%] xl:w-[30%]'>
          <Sidebar/>
          </div>
        </div>
        
      </div>

      
    </>
  )
}

export default Blog
