import React from 'react'
import director from '../assets/photo/2.png'

function AboutMd() {
  return (
    <>
      <div className="grid lg:grid-cols-3 gap-12 items-start">

        {/* Left Side */}
        <div>

          {/* Director Image */}
          <div className="relative mb-6 overflow-hidden rounded-2xl border border-gray-200">

            <img
              src={director}
              alt="Managing Director"
              className="w-full h-72 lg:h-80 object-cover object-center"
            />

            {/* Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0D1F35]/90 to-transparent p-4">

              <h3 className="text-lg font-semibold text-white">
                Er. Pushkar Malla
              </h3>

              <p className="text-red-300 text-sm">
                Managing Director
              </p>

            </div>
          </div>

          {/* Director Info */}
          <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg">

            <h3 className="text-2xl font-bold text-[#0D1F35] mb-5">
              Director Information
            </h3>

            {[
              ['Experience', '10+ Years'],
              ['Qualification', 'Engineering Management'],
              ['Specialization', 'Infrastructure Planning'],
              ['Focus', 'Project Supervision']
            ].map((item, index) => (
              <div
                key={index}
                className="flex justify-between py-3 border-b border-gray-200 last:border-0"
              >
                <span className="text-gray-500 text-sm">
                  {item[0]}
                </span>

                <span className="text-[#0D1F35] font-semibold text-sm text-right">
                  {item[1]}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-2">

          {/* Heading */}
          <div className="mb-8 max-w-3xl">

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1F35] mt-3 mb-3">
              Er. Pushkar Malla
            </h2>

            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-2 rounded-full bg-red-100 text-red-700 border border-red-200">
              Managing Director
            </span>

          </div>

          {/* Content */}
          <div className="space-y-5 text-gray-600 leading-relaxed mb-10">

            <p>
              Malla & Group Engineering Associates Pvt. Ltd. is committed to
              delivering professional engineering consultancy,
              infrastructure planning, supervision, and project management
              services with quality, responsibility, and technical excellence.
            </p>

            <p>
              Since our establishment in 2072 B.S. (2015 A.D.), we have
              continuously worked toward sustainable infrastructure
              development across Nepal while maintaining professional
              standards, transparency, and dependable engineering solutions
              for both public and private sector projects.
            </p>

            <p>
              Our objective is to provide practical engineering solutions
              that contribute to safe, efficient, and long-term development
              while building strong relationships with clients,
              stakeholders, and communities.
            </p>

          </div>

          {/* Director Message */}
          <div className="bg-[#F8FAFC] border border-gray-200 border-l-4 border-red-700 rounded-2xl p-7 hover:shadow-lg transition-all duration-300">

            <p className="text-gray-600 italic leading-relaxed mb-4">
              "We believe engineering is not only about technical
              solutions but also about trust, responsibility,
              and sustainable development. Our commitment remains
              focused on delivering quality work and professional
              excellence in every project."
            </p>

            <h4 className="text-[#0D1F35] font-semibold">
              — Er. Pushkar Malla, Managing Director
            </h4>

          </div>

        </div>

      </div>
    </>
  )
}

export default AboutMd