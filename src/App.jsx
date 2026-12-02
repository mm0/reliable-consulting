import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import CaseStudy from './components/CaseStudy'
import Results from './components/Results'
import Links from './components/Links'
import Resume from './components/Resume'
import Portfolio from './components/Portfolio'
import Project from './components/Project'
import ScrollToTop from './components/ScrollToTop'
import CursorGlow from './components/CursorGlow'

import '../public/css/font-awesome.css'
import '../public/css/icomoon.css'
import './site.css'

export default function App() {
  return (
    <>
      <CursorGlow />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/projects/:project" element={<Project />} />
          <Route path="/results" element={<Results />} />
          <Route path="/results/:slug" element={<CaseStudy />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/links" element={<Links />} />
          <Route path="/schedule" element={<Contact />} />
          <Route path="/contact" element={<Navigate to="/schedule" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
