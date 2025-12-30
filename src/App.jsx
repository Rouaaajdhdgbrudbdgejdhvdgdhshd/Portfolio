import './App.css';
import { useState } from 'react';
import Header from '../components/header/Header';
import Home from '../components/home/Home';
import About from '../components/about/About';
import Skills from '../components/skills/Skills';
import Experience from '../components/experience/Experience';
import Work from '../components/work/Work';
import Testimonials from '../components/testimonials/Testimonials';
import Contact from '../components/contact/Contact';
import ScrollUp from '../components/scrollup/ScrollUp';
import CustomCursor from './components/cursor/CustomCursor';

function App() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className='main'>
        <Home />
        <Work />
        <Skills />
        <Experience />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <ScrollUp />
    </>
  );
}

export default App;