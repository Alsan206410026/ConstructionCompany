import React, { useEffect } from 'react'
import Fr from '../FrontendLayout/Fr'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBriefcase,
  faEye,
  faWrench,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons'

function Services() {
   // Scroll to top on page change
    useEffect(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }, [])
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

              <span className="text-red-500 font-semibold">
                {'>'}
              </span>

              <span className="text-red-500 font-medium">
                Services
              </span>
            </div>

            {/* Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif"
              }}
            >
              Our Services
            </h1>

            {/* Description */}
            <p className="text-slate-300 mt-4 max-w-2xl text-sm sm:text-base leading-7">
              Comprehensive engineering and consultancy
              solutions across the full project lifecycle
              — from concept to commissioning.
            </p>

          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-[#F8FAFC]">

          <div className="max-w-7xl mx-auto px-6">

            {/* Heading */}
            <div className="text-center mb-16">

              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-2 rounded-full bg-red-100 text-red-700 border border-red-200">
                Our Services
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1F35] mb-5">
                Professional Engineering Services
              </h2>

              <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed text-base lg:text-lg">
                We provide multidisciplinary engineering consultancy,
                project supervision, planning, infrastructure
                development, and technical advisory services
                with professionalism and technical excellence.
              </p>

            </div>

            <div className="space-y-8">

              {/* Service 1 */}
              <div className="bg-white  rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl duration-300">

                <div className="grid md:grid-cols-2">

                  {/* Content */}
                  <div className="p-8 lg:p-10">

                    <div className="w-14 h-14 rounded-xl bg-[#0D1F35] flex items-center justify-center mb-5">
                      <FontAwesomeIcon
                        icon={faBriefcase}
                        className="text-red-500 text-xl"
                      />
                    </div>

                    <h3 className="text-3xl font-bold text-[#0D1F35] mb-4">
                      Construction Consultancy
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-4">
                      Providing complete engineering consultancy
                      from project planning to implementation
                      with quality supervision and sustainable
                      construction practices.
                    </p>

                    <p className="text-gray-500 text-sm leading-relaxed">
                      We provide reliable consultancy services
                      for infrastructure, construction, and
                      engineering projects with proper
                      technical guidance.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3">

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="text-red-500"
                        />
                        Expert Team
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="text-red-500"
                        />
                        Reliable Service
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="text-red-500"
                        />
                        On-Time Delivery
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="text-red-500"
                        />
                        Quality Assurance
                      </div>

                    </div>

                  </div>

                  {/* Image */}
                  <div className="min-h-[300px] hidden md:block">
                    <img
                      src="https://images.unsplash.com/photo-1503594384566-461fe158e797?w=700&h=480&fit=crop&auto=format"
                      alt="Construction Consultancy"
                      className=" w-full h-full object-cover"
                    />
                  </div>

                </div>
              </div>

              {/* Service 2 */}
              <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl duration-300">

                <div className="grid md:grid-cols-2">

                  {/* Image */}
                  <div className="min-h-[300px] hidden md:block">
                    <img
                      src="https://images.unsplash.com/photo-1503594384566-461fe158e797?w=700&h=480&fit=crop&auto=format"
                      alt="Project Supervision"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-10">

                    <div className="w-14 h-14 rounded-xl bg-[#0D1F35] flex items-center justify-center mb-5">
                      <FontAwesomeIcon
                        icon={faEye}
                        className="text-red-500 text-xl"
                      />
                    </div>

                    <h3 className="text-3xl font-bold text-[#0D1F35] mb-4">
                      Project Supervision
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-4">
                      Professional site supervision ensuring
                      quality, timeline management, and
                      engineering standards.
                    </p>

                    <p className="text-gray-500 text-sm leading-relaxed">
                      We monitor project quality, safety
                      measures, technical specifications,
                      and implementation standards.
                    </p>

                  </div>

                </div>
              </div>

              {/* Service 3 */}
              <div className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl duration-300">

                <div className="grid md:grid-cols-2">

                  {/* Content */}
                  <div className="p-8 lg:p-10">

                    <div className="w-14 h-14 rounded-xl bg-[#0D1F35] flex items-center justify-center mb-5">
                      <FontAwesomeIcon
                        icon={faWrench}
                        className="text-red-500 text-xl"
                      />
                    </div>

                    <h3 className="text-3xl font-bold text-[#0D1F35] mb-4">
                      Engineering Solutions
                    </h3>

                    <p className="text-gray-600 leading-relaxed mb-4">
                      Innovative civil engineering and
                      technical solutions designed to
                      overcome project challenges.
                    </p>

                    <p className="text-gray-500 text-sm leading-relaxed">
                      Our engineers provide sustainable
                      and cost-effective engineering
                      services for infrastructure and
                      development projects.
                    </p>

                  </div>

                  {/* Image */}
                  <div className="min-h-[300px] hidden md:block">
                    <img
                      src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=700&h=480&fit=crop&auto=format"
                      alt="Engineering Solutions"
                      className="w-full h-full object-cover"
                    />
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>

      </Fr>
    </>
  )
}

export default Services