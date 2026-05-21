import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowRight,
  faEnvelope,
  faFileAlt,
  faPhone
} from '@fortawesome/free-solid-svg-icons'

import {
  faFacebookF,
  faInstagram,
  faLinkedin,
  faTwitter,
  faYoutube
} from '@fortawesome/free-brands-svg-icons'

import { NavLink } from 'react-router-dom'

function Header() {

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinkClass =
    "relative block lg:inline-block lg:hover:text-red-500 transition-colors duration-150 ease-out lg:before:content-[''] lg:before:absolute lg:before:left-0 lg:before:-bottom-1 lg:before:w-0 lg:before:h-[2px] lg:before:bg-red-500 lg:before:transition-all lg:before:duration-150 lg:before:ease-out hover:before:w-full"

  useEffect(() => {

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

    }

    window.addEventListener('scroll', handleScroll)

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }

  }, [])

  return (
    <>
      <div className="h-[200vh]">

        {/* Top Header */}
        <header className="hidden lg:block bg-[#060E1A] text-white py-2">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

            {/* Left */}
            <ul className="flex items-center gap-6 text-sm">
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faPhone} />
                <span><NavLink to="tel:+919876543210">+91 9876543210</NavLink></span>
              </li>

              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} />
                <span><NavLink to="mailto:alsanpokareel@gmail.com">alsanpokareel@gmail.com</NavLink></span>
              </li>
            </ul>

            {/* Right */}
            <ul className="flex items-center gap-4 text-sm">
              <li className="cursor-pointer hover:text-red-500 transition duration-300">
                <FontAwesomeIcon icon={faFacebookF} />
              </li>

              <li className="cursor-pointer hover:text-red-500 transition duration-300">
                <FontAwesomeIcon icon={faTwitter} />
              </li>

              <li className="cursor-pointer hover:text-red-500 transition duration-300">
                <FontAwesomeIcon icon={faLinkedin} />
              </li>

              <li className="cursor-pointer hover:text-red-500 transition duration-300">
                <FontAwesomeIcon icon={faInstagram} />
              </li>

              <li className="cursor-pointer hover:text-red-500 transition duration-300">
                <FontAwesomeIcon icon={faYoutube} />
              </li>

              <li className="border-r border-gray-400 h-5"></li>

              <li className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition duration-300">
                <FontAwesomeIcon icon={faFileAlt} />
                <span>Company Profile</span>
              </li>
            </ul>
          </div>
        </header>

        {/* Bottom Header */}
        <header
          className={`py-4 transition-colors duration-150 ease-out
          ${isScrolled
              ? 'bg-white text-black shadow-lg z-50 fixed top-0 w-full'
              : 'bg-[#0D1F35] text-white'
            }`}
        >
          <div className={`max-w-7xl mx-auto px-4 flex items-center justify-between ${isMenuOpen ? 'relative' : ''}`} >

            {/* Logo */}
            <div>
              <h1 className="text-3xl font-bold">
                <NavLink to="/">Construction Co.</NavLink>
              </h1>
            </div>

            {/* Navigation */}
            <nav>
              <ul className={`lg:flex items-center gap-8 font-medium ${isMenuOpen ? 'block border-t border-gray-400 mt-4 w-full py-4 space-y-4 absolute top-full left-0 right-0 bg-[#0D1F35] shadow-lg' : 'hidden lg:flex'}`} >

                <li className={`${isMenuOpen ? 'mx-6' : ''}`}>
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                      isActive
                        ? `${navLinkClass} text-red-500 lg:before:w-full  ${isMenuOpen ? 'px-3 py-2 rounded-md  w-full  bg-red-100/20' : ''}`
                        : `${isMenuOpen ? 'px-3 py-2 text-white rounded-md w-full' : ''} ${navLinkClass}`
                    }
                  >
                    Home
                  </NavLink>
                </li>

                <li className={`${isMenuOpen ? 'mx-4' : ''}`}>
                  <NavLink
                    to="/about"
                    end
                    className={({ isActive }) =>
                      isActive
                        ? `${navLinkClass} text-red-500 lg:before:w-full  ${isMenuOpen ? 'px-3 py-2 rounded-md  w-full  bg-red-100/20' : ''}`
                        : `${isMenuOpen ? 'px-3 py-2 text-white rounded-md w-full' : ''} ${navLinkClass}`
                    }
                  >
                    About Us
                  </NavLink>
                </li>

                <li className={`${isMenuOpen ? 'mx-4' : ''}`}>
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      isActive
                        ? `${navLinkClass} text-red-500 lg:before:w-full  ${isMenuOpen ? 'px-3 py-2 rounded-md  w-full  bg-red-100/20' : ''}`
                        : `${isMenuOpen ? 'px-3 py-2 text-white rounded-md w-full' : ''} ${navLinkClass}`
                    }
                  >
                    Services
                  </NavLink>
                </li>

                <li className={`${isMenuOpen ? 'mx-4' : ''}`}>
                  <NavLink
                    to="/gallery"
                    className={({ isActive }) =>
                      isActive
                        ? `${navLinkClass} text-red-500 lg:before:w-full  ${isMenuOpen ? 'px-3 py-2 rounded-md w-full  bg-red-100/20' : ''}`
                        : `${isMenuOpen ? 'px-3 py-2 text-white rounded-md w-full' : ''} ${navLinkClass}`
                    }
                  >
                    Gallery
                  </NavLink>
                </li>

                <li className={`${isMenuOpen ? 'mx-4' : ''}`}>
                  <NavLink
                    to="/projects"
                    className={({ isActive }) =>
                      isActive
                        ? `${navLinkClass} text-red-500 lg:before:w-full  ${isMenuOpen ? 'px-3 py-2 rounded-md w-full  bg-red-100/20' : ''}`
                        : `${isMenuOpen ? 'px-3 py-2 text-white rounded-md w-full' : ''} ${navLinkClass}`
                    }
                  >
                    Projects
                  </NavLink>
                </li>

                <li className={`${isMenuOpen ? 'mx-4' : ''}`}>
                  <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                      isActive
                        ? `${navLinkClass} text-red-500 lg:before:w-full  ${isMenuOpen ? 'px-3 py-2 rounded-md w-full  bg-red-100/20' : ''}`
                        : `${isMenuOpen ? 'px-3 py-2 text-white rounded-md w-full' : ''} ${navLinkClass}`
                    }
                  >
                    Contact Us
                  </NavLink>
                </li>

                {/* Mobile Button */}
                {isMenuOpen && (
                  <li className="px-4 pt-2 lg:hidden">
                    <button className="w-full flex items-center justify-center gap-2 bg-red-500 px-5 py-3 text-white rounded-md hover:bg-red-600 transition duration-300 font-bold">
                      Get Consultant
                      <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  </li>
                )}

                {isMenuOpen && (
                  <li className="px-4 pt-2 lg:hidden text-white  border-t border-gray-400">
                    <NavLink to="tel:+919876543210">+91 9876543210</NavLink>
                  </li>
                )}

              </ul>
            </nav>

            {/* Desktop Button */}
            <button className="hidden lg:flex items-center gap-2 bg-red-500 px-5 py-3 text-white rounded-md hover:bg-red-600 transition duration-300 font-bold">
              Get Consultant
              <FontAwesomeIcon icon={faArrowRight} />
            </button>



            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='lg:hidden' >
              <span className='flex flex-col items-center gap-1'>

                <span
                  className={`block h-0.5 w-5 ${isScrolled ? 'bg-black' : 'bg-white'}  transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                    }`}
                ></span>

                <span
                  className={`block h-0.5 w-5 ${isScrolled ? 'bg-black' : 'bg-white'} transition-all ${isMenuOpen ? 'opacity-0' : ''
                    }`}
                ></span>

                <span
                  className={`block h-0.5 w-5 ${isScrolled ? 'bg-black' : 'bg-white'} transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                    }`}
                ></span>

              </span>
            </button>

          </div>
        </header>

      </div>
    </>
  )
}

export default Header