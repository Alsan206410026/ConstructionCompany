import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faEnvelope,
    faPhone,
    faLocationDot,
    faClock,
    faChevronRight,
    faArrowRight
} from '@fortawesome/free-solid-svg-icons'

import {
    faFacebookF,
    faInstagram,
    faLinkedin,
    faTwitter,
    faYoutube
} from '@fortawesome/free-brands-svg-icons'

import { Link, NavLink } from 'react-router-dom'

function Footer() {
    return (
        <>
<section className="py-16 relative overflow-hidden bg-gradient-to-br from-[#1A3254] to-[#0A1828]">
  {/* Grid Background */}
  <div
    className="absolute inset-0 pointer-events-none opacity-[0.04]"
    style={{
      backgroundImage: `
        linear-gradient(rgb(200, 146, 42) 1px, transparent 1px),
        linear-gradient(90deg, rgb(200, 146, 42) 1px, transparent 1px)
      `,
      backgroundSize: "40px 40px"
    }}
  ></div>

  <div className="max-w-7xl mx-auto px-6 relative z-10">
    <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

      {/* Left Content */}
      <div>

        <h2
          className="text-4xl font-black text-white"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif"
          }}
        >
          READY TO BUILD SOMETHING GREAT?
        </h2>

        <p className="text-slate-300 text-sm mt-2">
          Let's discuss your next infrastructure project.
          Our team is ready.
        </p>

      </div>

      {/* Button */}
      <NavLink
        to="/contact"
        className="flex-shrink-0 flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-black px-8 py-4 rounded transition-colors text-sm"
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          letterSpacing: "0.08em"
        }}
      >
        START YOUR PROJECT
        <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
      </NavLink>

    </div>
  </div>
</section>
            <footer className="bg-[#0D1F35] text-white">

                {/* Main Footer */}
                <div className="py-16 border-t border-white/10">
                    <div className="max-w-7xl  mx-auto px-4 ">

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 ">

                            {/* Company Info */}
                            <div>
                                <h1 className="text-2xl font-bold mb-5">
                                    <NavLink to="/">Abc Group Engineering</NavLink>
                                </h1>

                                <p className="text-gray-400 text-sm leading-7 mb-6">
                                    We provide trusted construction, engineering,
                                    and consultancy services with modern solutions,
                                    innovative planning, and high-quality project execution.
                                </p>

                                <div className="flex items-center gap-4 text-lg">
                                    <a href="#" className="hover:text-red-500 transition duration-300">
                                        <FontAwesomeIcon icon={faFacebookF} />
                                    </a>

                                    <a href="#" className="hover:text-red-500 transition duration-300">
                                        <FontAwesomeIcon icon={faTwitter} />
                                    </a>

                                    <a href="#" className="hover:text-red-500 transition duration-300">
                                        <FontAwesomeIcon icon={faLinkedin} />
                                    </a>

                                    <a href="#" className="hover:text-red-500 transition duration-300">
                                        <FontAwesomeIcon icon={faInstagram} />
                                    </a>

                                    <a href="#" className="hover:text-red-500 transition duration-300">
                                        <FontAwesomeIcon icon={faYoutube} />
                                    </a>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div>
                                <h3 className="text-xl font-bold mb-5">
                                    Quick Links
                                </h3>

                                <ul className="space-y-3">

                                    <li>
                                        <NavLink
                                            to="/"
                                            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                            Home
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            to="/about"
                                            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                            About Us
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            to="/services"
                                            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                            Services
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            to="/gallery"
                                            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                            Gallery
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            to="/projects"
                                            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                            Projects
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            to="/contact"
                                            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300"
                                        >
                                            <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                            Contact Us
                                        </NavLink>
                                    </li>

                                </ul>
                            </div>

                            {/* Services */}
                            <div>
                                <h3 className="text-xl font-bold mb-5">
                                    Our Services
                                </h3>

                                <ul className="space-y-3">
                                    <li className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300 cursor-pointer">
                                        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                        Construction Consultancy
                                    </li>

                                    <li className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300 cursor-pointer">
                                        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                        Project Supervision
                                    </li>

                                    <li className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300 cursor-pointer">
                                        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                        Engineering Solutions
                                    </li>

                                    <li className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300 cursor-pointer">
                                        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                        Infrastructure Development
                                    </li>

                                    <li className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300 cursor-pointer">
                                        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                        Technical Advisory
                                    </li>

                                    <li className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition duration-300 cursor-pointer">
                                        <FontAwesomeIcon icon={faChevronRight} className="text-xs" />
                                        Design & Planning
                                    </li>
                                </ul>
                            </div>

                            {/* Contact Info */}
                            <div>
                                <h3 className="text-xl font-bold mb-5">
                                    Contact Info
                                </h3>

                                <ul className="space-y-5">

                                    <li className="flex items-start gap-3">
                                        <FontAwesomeIcon
                                            icon={faLocationDot}
                                            className="text-red-500 mt-1"
                                        />
                                        <span className="text-gray-400 text-sm">
                                            Kathmandu, Nepal
                                        </span>
                                    </li>

                                    <li className="flex items-start gap-3">
                                        <FontAwesomeIcon
                                            icon={faPhone}
                                            className="text-red-500 mt-1"
                                        />
                                        <span className="text-gray-400 text-sm">
                                            +977-98**********
                                        </span>
                                    </li>

                                    <li className="flex items-start gap-3">
                                        <FontAwesomeIcon
                                            icon={faEnvelope}
                                            className="text-red-500 mt-1"
                                        />
                                        <span className="text-gray-400 text-sm">
                                            alsanpokarel@gmail.com
                                        </span>
                                    </li>

                                    <li className="flex items-start gap-3">
                                        <FontAwesomeIcon
                                            icon={faClock}
                                            className="text-red-500 mt-1"
                                        />
                                        <span className="text-gray-400 text-sm">
                                            Mon - Fri : 8:00 AM - 6:00 PM
                                        </span>
                                    </li>

                                </ul>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="py-5 border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">

                        <p className="text-gray-500 text-sm text-center sm:text-left">
                            © {new Date().getFullYear()} Construction Co. All rights reserved.
                        </p>

                        <div className="flex items-center gap-5 text-sm">
                            <Link

                                className="text-gray-500 hover:text-red-500 transition duration-300"
                            >
                                Privacy Policy
                            </Link>

                            <Link

                                className="text-gray-500 hover:text-red-500 transition duration-300"
                            >
                                Terms & Conditions
                            </Link>

                            <Link

                                className="text-gray-500 hover:text-red-500 transition duration-300"
                            >
                                Cookie Policy
                            </Link>
                        </div>
                    </div>
                </div>

            </footer>
        </>
    )
}

export default Footer
