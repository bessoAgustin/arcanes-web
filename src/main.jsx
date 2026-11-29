import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import AboutUs from './components/AboutUs.jsx';
import Services from './components/Services.jsx';
import School from './components/School.jsx';
import Methodology from './components/Methodology';
import Contact from './components/Contact';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import { Analytics } from "@vercel/analytics/react"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nav />
    <Hero />
    <AboutUs />
    <Services />
    <School />
    <Methodology />
    <Contact />
    <Reviews />
    <Footer />
    <Analytics />
  </StrictMode>,
)
