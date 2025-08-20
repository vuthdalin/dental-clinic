import { useState, useEffect } from 'react';
import './App.css';
import Header from './Navbar/Header.jsx';
import Footer from './Navbar/Footer.jsx';
import Home from './Page/Home.jsx';
import About from './Page/About.jsx';
import OurTeam from './Page/OurTeam.jsx';
import Blog from './Page/Blog.jsx';
import FAQ from './Page/FAQ.jsx';
import Contact from './Page/Contact.jsx';
import Services from './Page/Services.jsx';
import ScrollToTop from './Component/ScrollToTop.jsx';
import { Routes, Route } from 'react-router-dom'
import BlogDetail from './Page/BlogDetail.jsx';
import Categories from './Component/Categories.jsx';
function App() {
   

  return (
    <>
    <ScrollToTop></ScrollToTop>
    <Header></Header>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/OurTeam' element={<OurTeam/>}/>
      <Route path='/Services' element={<Services/>}/>
      <Route path='/Blog' element={<Blog/>}/>
      <Route path='/BlogDetail/:id' element={<BlogDetail/>}/>
      <Route path='/Categories/:name' element={<Categories/>}/>
      <Route path='/FAQ' element={<FAQ/>}/>
      <Route path='/ContactUs' element={<Contact/>}/>
      
    </Routes>
    <Footer></Footer>
    </>
    
  );
}


export default App;
  