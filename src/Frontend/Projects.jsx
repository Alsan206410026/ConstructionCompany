import React from 'react'
import Fr from '../FrontendLayout/Fr'

function Projects() {
  return (
   <>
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
                Projects
              </span>

            </div>

            {/* Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif"
              }}
            >
              Our Projects
            </h1>

            {/* Description */}
            <p className="text-slate-300 mt-4 max-w-2xl text-sm sm:text-base leading-7">
            From major transit infrastructure to commercial towers — our portfolio spans the breadth of modern construction.
            </p>

          </div>
        </section>
   </Fr>
   </>
  )
}

export default Projects