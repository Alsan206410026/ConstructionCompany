import React, {
  useEffect,
  useMemo,
  useState,
} from 'react'
import { projects } from './ProjectsData'
import Fr from '../FrontendLayout/Fr'
import {
  FaArrowLeft,
  FaArrowRight,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Projects() {
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] =
    useState(1)
  const [itemsPerPage, setItemsPerPage] =
    useState(12)
  // Responsive pagination
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) {
        // Mobile: 1 column, 10 cards
        setItemsPerPage(6)
      } else if (
        window.innerWidth < 1024
      ) {
        // Tablet: 2 columns, 14 cards
        setItemsPerPage(8)
      } else {
        // Desktop: 3 columns, 21 cards
        setItemsPerPage(12)
      }
    }

    updateItemsPerPage()

    window.addEventListener(
      'resize',
      updateItemsPerPage
    )

    return () => {
      window.removeEventListener(
        'resize',
        updateItemsPerPage
      )
    }
  }, [])

  // Reset page on screen resize
  useEffect(() => {
    setCurrentPage(1)
  }, [itemsPerPage])

  // Reset page on search
  useEffect(() => {
    setCurrentPage(1)
  }, [search])

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [currentPage])

  // Search filter
  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      Object.values(project)
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [search, projects])

  // Pagination
  const totalPages = Math.ceil(
    filteredProjects.length /
    itemsPerPage
  )

  const startIndex =
    (currentPage - 1) *
    itemsPerPage

  const paginatedProjects =
    filteredProjects.slice(
      startIndex,
      startIndex + itemsPerPage
    )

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
    <>
      <Fr>

        {/* Hero Section */}
        <section className="py-20 relative overflow-hidden bg-gradient-to-tl from-[#1A3254] to-[#0A1828]">

          {/* Grid Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage: `
                linear-gradient(rgb(239,68,68) 1px, transparent 1px),
                linear-gradient(90deg, rgb(239,68,68) 1px, transparent 1px)
              `,
              backgroundSize:
                '60px 60px',
            }}
          />

          <div className="max-w-7xl mx-auto px-6 relative z-10">

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
              <span>Home</span>
              <span className="text-red-500">
                {'>'}
              </span>
              <span className="text-red-500 font-medium">
                Projects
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
              Our Projects
            </h1>

            {/* Description */}
            <p className="text-slate-300 mt-4 max-w-2xl text-sm sm:text-base leading-7">
              From major transit
              infrastructure to
              commercial towers —
              our portfolio spans the
              breadth of modern
              construction.
            </p>
          </div>
        </section>

        {/* Search */}
        <section className="py-10">
          <div className="max-w-7xl mx-auto px-6">

            <input
              type="text"
              placeholder="Search by title, budget, status, JV, code..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="w-full bg-white border border-slate-300 rounded-2xl px-5 py-4 outline-none focus:border-[#3267b2] focus:ring-2 focus:ring-[#3267b2]/20 transition"
            />
          </div>
        </section>

        {/* Project Cards */}
        {/* Project Cards */}
        <section>
          <div className="max-w-7xl mx-auto px-6 pb-16">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

              {paginatedProjects.length > 0 ? (
                paginatedProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/projects/${project.id}`}
                  >
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-tl from-[#3267b2] to-[#0A1828] shadow-lg hover:scale-105 transition-transform duration-300 h-full">

                      {/* Shape */}
                      <div className="absolute top-0 right-0 w-40 h-40 bg-white [clip-path:circle(70%_at_100%_0)]" />

                      {/* Status */}
                      <span
                        className={`absolute top-4 right-2 z-20 bg-white text-sm px-3 py-1 rounded-full font-semibold
                ${project.status === 'Completed'
                            ? 'text-green-600'
                            : project.status === 'Running'
                              ? 'text-yellow-500'
                              : 'text-red-500'
                          }`}
                      >
                        {project.status}
                      </span>

                      {/* Image */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-52 object-cover"
                      />

                      {/* Content */}
                      <div className="p-6 relative z-10">
                        <h3 className="text-xl font-bold text-white">
                          {project.title}
                        </h3>

                        <ul className="text-slate-300 mt-4 space-y-2">
                          <li>
                            <span className="font-semibold text-white">
                              Budget:
                            </span>{' '}
                            {project.budget}
                          </li>

                          <li>
                            <span className="font-semibold text-white">
                              JV:
                            </span>{' '}
                            {project.jv}
                          </li>

                          <li>
                            <span className="font-semibold text-white">
                              Project Code:
                            </span>{' '}
                            {project.code}
                          </li>
                        </ul>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <h2 className="text-2xl font-bold text-slate-500">
                    No Projects Found
                  </h2>

                  <p className="text-slate-400 mt-2">
                    Try searching with another keyword.
                  </p>
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-12">

              {/* Previous */}
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition
        ${currentPage === 1
                    ? 'bg-slate-300 cursor-not-allowed'
                    : 'bg-[#0A1828] text-white hover:scale-105'
                  }`}
              >
                <FaArrowLeft />
              </button>

              {/* Page Number */}
              <span className="text-lg font-semibold text-slate-700">
                {currentPage} / {totalPages || 1}
              </span>

              {/* Next */}
              <button
                onClick={handleNext}
                disabled={
                  currentPage === totalPages ||
                  totalPages === 0
                }
                className={`w-12 h-12 rounded-full flex items-center justify-center transition
        ${currentPage === totalPages ||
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
    </>
  )
}

export default Projects