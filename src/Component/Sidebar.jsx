import { ChevronRightIcon, Search } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

const Categories = [
  { id: 1, Categorie: "Dental Care" },
  { id: 2, Categorie: "Dentistry" },
  { id: 3, Categorie: "Oral Health" }
];

const ShowCategorie = ({ Categorie }) => (
  <Link to={`/Categories/${Categorie.replace(/\s+/g, '-')}`} className="flex items-center text-[0.9rem]  lg:text-base gap-2 text-gray-500 hover:text-cyan-600 transition">
    <ChevronRightIcon className="w-4 h-4   xl:w-5 xl:h-5 text-[#25cad2]"   strokeWidth={2.5}/>
    {Categorie}
  </Link>
);

const Sidebar = () => {
  return (
    <div className="space-y-5 sm:space-y-4 lg:space-y-5 xl:space-y-10">
     
      <form className="relative hidden sm:block">
        <input
          type="text"
          className="border border-gray-300 py-1 px-2  lg:py-2 lg:px-3 w-full rounded"
          placeholder="Search ..."
        />
        <Search className="absolute top-2 right-3 lg:top-3  text-gray-400 w-4 h-4  lg:w-5 lg:h-5" />
      </form>

     
      <div className="mt-5 sm:mt-0 space-y-1 sm:space-y-2 lg:space-y-3">
        <h1 className="text-lg sm:text-lg lg:text-xl xl:text-2xl text-[#153e78] ">Categories</h1>
        {Categories.map((item) => (
          <ShowCategorie key={item.id} id={item.id} Categorie={item.Categorie} />
        ))}
      </div>


      <div className="space-y-0.5 sm:space-y-1 lg:space-y-3 xl:space-y-4">
        <h1 className="text-lg lg:text-xl xl:text-2xl text-[#153e78] ">Recent Posts</h1>
        <div className='border-b border-gray-200 sm:pb-4 pb-3'>
          <Link to={`/BlogDetail/1`} className=' text-[0.9rem] lg:text-base text-gray-500 hover:text-cyan-600 transition '>10 natural ways to whiten teeth in a helthy way</Link>
        </div>
        <div className='border-b border-gray-200 sm:pb-4 pb-3'>
          <Link to={`/BlogDetail/2`} className='text-[0.9rem] lg:text-base text-gray-500 hover:text-cyan-600 transition '>7 Seven causes of a green tongue that causes teeth problems</Link>
        </div>
        <div className='border-b border-gray-200 sm:pb-4 pb-3'>
          <Link  to={`/BlogDetail/3`}className='text-[0.9rem] lg:text-base text-gray-500 hover:text-cyan-600 transition '>What is the best kind of toothpaste to use?</Link>
        </div>
        <div className='border-b border-gray-200 sm:pb-4 pb-3'>
          <Link to={`/BlogDetail/4`} className='text-[0.9rem] lg:text-base text-gray-500 hover:text-cyan-600 transition '>Everything you need to know about jaw pain</Link>
        </div>
        <div>
          <Link to={`/BlogDetail/5`} className='text-[0.9rem] lg:text-base text-gray-500 hover:text-cyan-600 transition '>How to treat a loose tooth in adults</Link>
        </div>
        
      </div>


      <div className='space-y-3 text-gray-500'>
        <h1 className="text-lg lg:text-xl xl:text-2xl text-[#153e78] ">Opening Hours</h1>
        <div className='flex justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base '>
          <p>Monday</p>
          <p>8:00 - 16:00</p>
        </div>
        <div className='flex justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base'>
          <p>Tueday</p>
          <p>8:00 - 16:00</p>
        </div>
        <div className='flex justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base'>
          <p>Wednesday</p>
          <p>8:00 - 16:00</p>
        </div>
        <div className='flex text-cyan-400 justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base'>
          <p>Thursday</p>
          <p>10:00 - 18:00</p>
        </div>
        <div className='flex justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base'>
          <p>Friday</p>
          <p>8:00 - 16:00</p>
        </div>
        <div className='flex justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base'>
          <p>Saturday</p>
          <p>8:00 - 16:00</p>
        </div>
        <div className='flex justify-between border p-2 border-gray-200 rounded text-[0.9rem] lg:text-base'>
          <p>Sunday</p>
          <p>Closed</p>
        </div>
      </div>
    </div>

  );
};

export default Sidebar;
