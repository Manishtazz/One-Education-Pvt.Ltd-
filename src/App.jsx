import React from 'react'
import NAV from './Components/NAV'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './Components/Pages/Home'
import AboutUs from './Components/Pages/AboutUs'
import StudyAbroad from './Components/Pages/StudyAbroad'
import Services from './Components/Pages/Services'
import ContactUs from './Components/Pages/ContactUs'
import AdmissionForm from './Components/Pages/AdmissionForm'
import FreeConsultant from './Components/Pages/FreeConsultant'
import { Toaster } from 'sonner'

const pageVariants = {
  initial: {
    opacity: 0,
    y: 100,
    scale: 0.9,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    y: -100,
    scale: 0.9,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
}

function AnimatedRoute({ element }) {
  return (
    <motion.div
      variants={pageVariants}
      initial='initial'
      animate='animate'
      exit='exit'
    >
      {element}
    </motion.div>
  )
}

function App() {
  const location = useLocation()

  return (
    <>
    <section className='flex flex-col min-w-full'>
      <NAV/>
      <AnimatePresence mode='wait'>
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<AnimatedRoute element={<Home />} />} />
          <Route path='/about' element={<AnimatedRoute element={<AboutUs />} />} />
          <Route path='/study_abroad' element={<AnimatedRoute element={<StudyAbroad />} />} />
          <Route path='/services' element={<AnimatedRoute element={<Services />} />} />
          <Route path='/contact_us' element={<AnimatedRoute element={<ContactUs />} />} />
          <Route path='/admission' element={<AnimatedRoute element={<AdmissionForm />} />} />
          <Route path='/free_consultant' element={<AnimatedRoute element={<FreeConsultant />} />} />
        </Routes>
      </AnimatePresence>
       <Toaster />
    </section>
    </>
  )
}

export default App