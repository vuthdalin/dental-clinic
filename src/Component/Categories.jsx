import { ChevronRight } from 'lucide-react';
import React from 'react';
import { Link, useParams } from 'react-router-dom';

const DetailCategories = [
  {
    Categorie: "Dental Care",
    detail: [
      {
        id: 1,
        img: "/blog1-1-720x461.jpg",
        title: "10 natural ways to whiten teeth in a helthy way",
        date: "April 9, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 5,
        img: "/blog6-2.jpg",
        title: "How to treat a loose tooth in adults",
        date: "April 9, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 6,
        img: "/blog3-1-720x461.jpg",
        title: "Everything you need to know about a dead tooth",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 4,
        img: "/blog4-2-720x461.jpg",
        title: "Everything you need to know about jaw pain",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
    ],
  },
  {
    id: 2,
    Categorie: "Dentistry",
    detail: [
      {
        id: 2,
        img: "/blog2-1.jpg",
        title: "Seven causes of a green tongue that causes teeth problems",
        date: "April 9, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 3,
        img: "/blog3-1-720x461.jpg",
        title: "What is the best kind of toothpaste to use?",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 5,
        img: "/blog6-2-720x461.jpg",
        title: "How to treat a loose tooth in adults",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 6,
        img: "/blog7-720x461.jpg",
        title: "Everything you need to know about a dead tooth",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
    ],
  },
  {
    id: 3,
    Categorie: "Oral Health",
    detail: [
      {
        id: 3,
        img: "/blog3-1-720x461.jpg",
        title: "What is the best kind of toothpaste to use?",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
      {
        id: 5,
        img: "/blog6-2-720x461.jpg",
        title: "How to treat a loose tooth in adults",
        date: "April 6, 2018 | No Comments",
        description:
          "Lorem ipsum dolor sit amet, elit sagittis mi non tincidunt molestie aliquam iaculis sodales leo vel aliquet donec id lorem elit aenean ullamcorper quis dolor interdum…",
      },
    ],
  },
];

const Categories = () => {
  const { name } = useParams();
  const CategorieName = name.replace(/-/g, ' ');
  const category = DetailCategories.find(c => c.Categorie === CategorieName);

  return (
    <div className="">
      {/* Header Banner */}
      <div className="AboutUs relative w-full h-[3rem] sm:h-[5rem] xl:h-[6rem]">
        <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 ColorOverlay"></div>
        <div className="absolute inset-0 flex items-center justify-start text-white text-xl sm:text-2xl xl:text-3xl left-[5%] sm:left-[12%] lg:left-[13%] xl:left-[16%]">
          <h1>{category?.Categorie}</h1>
        </div>
      </div>

      {/* Blog List */}
      <div className="grid grid-cols-1 w-[95%] sm:w-[90%] lg:w-[75%] mx-auto gap-5 sm:gap-6 lg:gap-10 xl:gap-15 my-3 sm:my-6 lg:my-10 xl:my-15 py-5">
        {category?.detail.map((item) => (
          <div key={item.id} className="flex flex-col sm:flex-row shadow-lg items-start sm:items-center gap-3 sm:gap-4 lg:gap-6 xl:gap-10 p-4 rounded-md bg-white">
            <Link to={`/BlogDetail/${item.id}`} className="w-full sm:w-[35%]">
              <img src={item.img} alt={item.title} className="w-full h-auto object-cover rounded-md" />
            </Link>
            <div className="w-full sm:w-[65%] space-y-2 sm:space-y-2 lg:space-y-3 xl:space-y-5 text-gray-400">
              <div className="lg:space-y-1 xl:space-y-2">
                <h1 className="text-base sm:text-lg lg:text-xl xl:text-2xl text-[#22477F] font-medium">
                  {item.title}
                </h1>
                <p className="text-[0.7rem] sm:text-[0.75rem] lg:text-xs xl:text-sm">{item.date}</p>
              </div>
              <p className="text-[0.8rem] sm:text-sm xl:text-base">{item.description}</p>
              <Link
                to={`/BlogDetail/${item.id}`}
                className="group inline-flex items-center justify-center gap-2 text-cyan-500 text-sm font-medium hover:text-cyan-600 transition"
              >
                <span className="bg-cyan-100 text-cyan-500 group-hover:bg-cyan-400 group-hover:text-white p-2 rounded-full transition-all duration-300">
                  <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <span className="group-hover:text-cyan-500 text-sm text-gray-400 sm:text-sm lg:text-base">
                  Read more
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
