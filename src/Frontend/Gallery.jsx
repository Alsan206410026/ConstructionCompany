import React, { useEffect, useState } from 'react'
import Fr from '../FrontendLayout/Fr'
import { projects } from './ProjectsData'
import {
  FaArrowLeft,
  FaArrowRight,
} from 'react-icons/fa'

function Gallery() {
  const [currentPage, setCurrentPage] =
    useState(1)
  const [itemsPerPage, setItemsPerPage] =
    useState(12)

  // Responsive items per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerPage(12) // Desktop
      } else if (
        window.innerWidth >= 640
      ) {
        setItemsPerPage(8) // Tablet
      } else {
        setItemsPerPage(6) // Mobile
      }
    }

    handleResize()

    window.addEventListener(
      'resize',
      handleResize
    )

    return () =>
      window.removeEventListener(
        'resize',
        handleResize
      )
  }, [])

  // Reset page on resize
  useEffect(() => {
    setCurrentPage(1)
  }, [itemsPerPage])

  // Pagination Logic
  const indexOfLastItem =
    currentPage * itemsPerPage

  const indexOfFirstItem =
    indexOfLastItem - itemsPerPage

  const currentProjects =
    projects.slice(
      indexOfFirstItem,
      indexOfLastItem
    )

  const totalPages = Math.ceil(
    projects.length / itemsPerPage
  )

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [currentPage])

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(
        (prev) => prev + 1
      )
    }
  }

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(
        (prev) => prev - 1
      )
    }
  }

  return (
    <Fr>
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-tl from-[#1A3254] to-[#0A1828]">

        {/* Grid Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgb(239, 68, 68) 1px, transparent 1px),
              linear-gradient(90deg, rgb(239, 68, 68) 1px, transparent 1px)
            `,
            backgroundSize:
              '60px 60px',
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

        
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
            <span>Home</span>
            <span className="text-red-500 font-semibold">
              {'>'}
            </span>
            <span className="text-red-500 font-medium">
              Gallery
            </span>
          </div>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase"
            style={{
              fontFamily:
                "'Barlow Condensed', sans-serif",
            }}
          >
            Project Gallery
          </h1>

          {/* Description */}
          <p className="text-slate-300 mt-4 max-w-2xl text-sm sm:text-base leading-7">
            A visual record of
            infrastructure and
            construction excellence
            across our national
            portfolio.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {currentProjects.map(
              (project) => (
                <div
                  key={project.id}
                  className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
                >
                  {/* Image */}
                  <img
                    src={project.image}
                    alt={
                      project.title
                    }
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition-all duration-500"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 w-full p-5 translate-y-full group-hover:translate-y-0 transition-all duration-500 z-10">
                    <h3 className="text-white text-xl font-bold">
                      {
                        project.title
                      }
                    </h3>

                    <p className="text-slate-200 text-sm mt-1">
                      {
                        project.code
                      }
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 mt-12">

            {/* Previous */}
            <button
              onClick={
                handlePrev
              }
              disabled={
                currentPage === 1
              }
              className={`w-12 h-12 rounded-full flex items-center justify-center transition
              ${
                currentPage === 1
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-[#0A1828] text-white hover:scale-105'
              }`}
            >
              <FaArrowLeft />
            </button>

            {/* Page Number */}
            <span className="text-lg font-semibold text-slate-700">
              {currentPage} /{' '}
              {totalPages || 1}
            </span>

            {/* Next */}
            <button
              onClick={
                handleNext
              }
              disabled={
                currentPage ===
                  totalPages ||
                totalPages === 0
              }
              className={`w-12 h-12 rounded-full flex items-center justify-center transition
              ${
                currentPage ===
                  totalPages ||
                totalPages === 0
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-[#0A1828] text-white hover:scale-105'
              }`}
            >
              <FaArrowRight />
            </button>
          </div>

        </div>
      </section>
    </Fr>
  )
}

export default Gallery