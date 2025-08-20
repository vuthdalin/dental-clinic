
import React from 'react'
import { useParams } from 'react-router-dom'
import Sidebar from '../Component/Sidebar';
import SameBlogDetail from '../Component/SameBlogDetail';
const detailBlog=[
  {
    id:1,
    img:"/blog1-1-720x461.jpg",
    title:"10 natural ways to whiten teeth in a helthy way",
    description1:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean consequat tellus nunc. Praesent venenatis, nisl ac consequat auctor, risus justo aliquet nisl, eu tristique tellus purus non erat. Aliquam cursus urna vel turpis sagittis semper ac id neque. Aliquam lectus velit, lacinia iaculis ante in, interdum egestas nibh. Donec pellentesque sapien quis dictum hendrerit. Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio.",
    description2:"Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio."
  },
  {
    id:2,
    img:"/blog2-1.jpg",
    title:"Seven causes of a green tongue that causes teeth problems",
    description1:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean consequat tellus nunc. Praesent venenatis, nisl ac consequat auctor, risus justo aliquet nisl, eu tristique tellus purus non erat. Aliquam cursus urna vel turpis sagittis semper ac id neque. Aliquam lectus velit, lacinia iaculis ante in, interdum egestas nibh. Donec pellentesque sapien quis dictum hendrerit. Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio.",
    description2:"Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio."
  },
  {
    id:3,
    img:"/blog3-1-720x461.jpg",
    title:"What is the best kind of toothpaste to use?",
    description1:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean consequat tellus nunc. Praesent venenatis, nisl ac consequat auctor, risus justo aliquet nisl, eu tristique tellus purus non erat. Aliquam cursus urna vel turpis sagittis semper ac id neque. Aliquam lectus velit, lacinia iaculis ante in, interdum egestas nibh. Donec pellentesque sapien quis dictum hendrerit. Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio.",
    description2:"Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio."
  
  },
  {
    id:4,
    img:"/blog4-2-720x461.jpg",
    title:"Everything you need to know about jaw pain",
    description1:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean consequat tellus nunc. Praesent venenatis, nisl ac consequat auctor, risus justo aliquet nisl, eu tristique tellus purus non erat. Aliquam cursus urna vel turpis sagittis semper ac id neque. Aliquam lectus velit, lacinia iaculis ante in, interdum egestas nibh. Donec pellentesque sapien quis dictum hendrerit. Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio.",
    description2:"Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio."
  
  },
  {
    id:5,
    img:"/blog6-2-720x461.jpg",
    title:"How to treat a loose tooth in adults",
    description1:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean consequat tellus nunc. Praesent venenatis, nisl ac consequat auctor, risus justo aliquet nisl, eu tristique tellus purus non erat. Aliquam cursus urna vel turpis sagittis semper ac id neque. Aliquam lectus velit, lacinia iaculis ante in, interdum egestas nibh. Donec pellentesque sapien quis dictum hendrerit. Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio.",
    description2:"Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio."
  },
  {
    id:6,
    img:"/blog7-720x461.jpg", 
    title:"Everything you need to know about a dead tooth", 
    description1:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean consequat tellus nunc. Praesent venenatis, nisl ac consequat auctor, risus justo aliquet nisl, eu tristique tellus purus non erat. Aliquam cursus urna vel turpis sagittis semper ac id neque. Aliquam lectus velit, lacinia iaculis ante in, interdum egestas nibh. Donec pellentesque sapien quis dictum hendrerit. Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio.",
    description2:"Duis molestie enim nulla, ac placerat augue interdum sed. Curabitur tincidunt arcu nec nisl dictum ultricies. Nulla mauris massa, pellentesque sed facilisis ac, semper ac nulla. Donec vestibulum nisi eu ex finibus tempor. Vestibulum sit amet feugiat tortor. Quisque ac nisi eu nibh tincidunt bibendum vitae non odio."

  }

]
const BlogDetail = () => {
  const {id}=useParams();
  const blog=detailBlog.find((b)=>b.id===parseInt(id));
  if (!blog) {
    return (
      <div className="text-center mt-10 text-red-500">
        <h1>Blog not found</h1>
      </div>
    );
  }
  return (
    <>
      <div className="blogDetail relative w-full h-[3rem] sm:h-[5rem] xl:h-[8rem]">
        {/* Background Image */}
        <img src="/Testimonials.jpg" alt="Banner" className="w-full h-full object-cover" />

        {/* Color Overlay */}
        <div className="absolute inset-0 ColorOverlay bg-opacity-50"></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center pl-[5%] sm:pl-[12%] lg:pl-[13%] xl:pl-[16%] text-white space-y-3">
          <h1 className="text-xl sm:text-2xl xl:text-3xl ">{blog.title}</h1>
          <p className="text-sm  bg-[#277685] w-80 rounded text-center p-1 ">Posted by admin | April 9, 2018 | No Comments</p>
        </div>
      </div>
      <div className='w-[75%] mx-auto my-10  flex gap-6'>
        <div className="p-4 space-y-6 text-gray-500  w-[75%]">
          <img src={blog.img} alt="Blog" className="w-full rounded-lg shadow-lg " />
          <p className="leading-relaxed">{blog.description1}</p>
          <p className="leading-relaxed">{blog.description2}</p>
          <SameBlogDetail/>
        </div>

        <div className='w-[25%]'>
          <Sidebar></Sidebar>
        </div>
      </div>
      
    </>
   
  )
}

export default BlogDetail
