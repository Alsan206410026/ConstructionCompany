import React, { useEffect, useRef, useState } from 'react'
import Fr from '../FrontendLayout/Fr'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

function About() {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const previousPath = useRef(location.pathname)

  useEffect(() => {
    const prev = previousPath.current

    const cameFromOutside = !prev.startsWith('/about')

    if (cameFromOutside) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }

    previousPath.current = location.pathname
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navLinkClass =
    "relative block lg:inline-block lg:hover:text-red-500 transition-colors duration-150 ease-out lg:before:content-[''] lg:before:absolute lg:before:left-0 lg:before:-bottom-6 lg:before:w-0 lg:before:h-[2px] lg:before:bg-red-500 lg:before:transition-all lg:before:duration-150 lg:before:ease-out hover:before:w-full"

  return (
    <Fr>

      {/* About Hero Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-tl from-[#1A3254] to-[#0A1828]">

        {/* Grid Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgb(239, 68, 68) 1px, transparent 1px),
              linear-gradient(90deg, rgb(239, 68, 68) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
            <span>Home</span>
            <span className="text-red-500 font-semibold">{'>'}</span>
            <span className="text-red-500 font-medium">
              About Us
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif"
            }}
          >
            ABOUT OUR COMPANY
          </h1>

          {/* Description */}
          <p className="text-slate-300 mt-4 max-w-2xl text-sm sm:text-base leading-7">
            We provide professional engineering, consultancy, and
            infrastructure solutions with a strong commitment to
            quality, trust, and innovation.
          </p>

        </div>
      </section>

      {/* About Navigation */}
      <div
        className={`px-6 py-6 overflow-x-auto bg-white shadow-md relative z-20 ${
          isScrolled ? 'sticky top-21 md:top-22 lg:top-23' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto">

          <ul className="flex items-center gap-6 text-sm text-slate-500 min-w-max whitespace-nowrap">

            {/* About Us */}
            <li>
              <NavLink
                to="about-us"
                className={() =>
                  location.pathname === '/about' ||
                  location.pathname === '/about/about-us'
                    ? `${navLinkClass} text-red-500 lg:before:w-full`
                    : navLinkClass
                }
              >
                About Us
              </NavLink>
            </li>

            {/* Background */}
            <li>
              <NavLink
                to="background"
                className={({ isActive }) =>
                  isActive
                    ? `${navLinkClass} text-red-500 lg:before:w-full`
                    : navLinkClass
                }
              >
                Background & Timeline
              </NavLink>
            </li>

            {/* Company Profile */}
            <li>
              <NavLink
                to="company-profile"
                className={({ isActive }) =>
                  isActive
                    ? `${navLinkClass} text-red-500 lg:before:w-full`
                    : navLinkClass
                }
              >
                Company Profile
              </NavLink>
            </li>

            {/* MD Biography */}
            <li>
              <NavLink
                to="md-biography"
                className={({ isActive }) =>
                  isActive
                    ? `${navLinkClass} text-red-500 lg:before:w-full`
                    : navLinkClass
                }
              >
                MD Biography
              </NavLink>
            </li>

          </ul>
        </div>
      </div>

      {/* Body */}
      <section className="py-20 bg-[#F7F9FB] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <Outlet />
        </div>
      </section>

    </Fr>
  )
}

export default About