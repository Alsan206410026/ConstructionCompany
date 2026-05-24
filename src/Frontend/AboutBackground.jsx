import React from 'react'
import director1 from '../assets/photo/2.png'
import director2 from '../assets/photo/2.png'
import director3 from '../assets/photo/2.png'

function AboutBackground() {
  return (
    <>
      {/* Heading */}
      <div className="mb-14 max-w-3xl">

        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-2 rounded-full bg-red-100 text-red-700 border border-red-200">
          Our Background
        </span>

        <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1F35] mb-4 leading-tight">
          Our Journey of Growth
        </h2>

        <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
          Since our establishment in 2072 B.S. (2015 A.D.), we have been
          delivering professional engineering consultancy, planning,
          supervision, and infrastructure development services across Nepal.
        </p>

      </div>

      {/* Timeline */}
      <div className="relative max-w-4xl mb-24">

        {/* Timeline Line */}
        <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#0D1F35] via-red-700 to-red-200"></div>

        <div className="space-y-7">

          {/* Item 1 */}
          <div className="relative pl-16">

            <div className="absolute left-[11px] top-5 w-5 h-5 rounded-full bg-red-700 border-4 border-white shadow-md"></div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg">

              <h3 className="text-3xl font-bold text-[#0D1F35] mb-2">
                2015
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Malla & Group Engineering Associates Pvt. Ltd. was established
                in 2072 B.S. (2015 A.D.) with the vision of providing reliable,
                innovative, and sustainable engineering consultancy services
                throughout Nepal.
              </p>

            </div>
          </div>

          {/* Item 2 */}
          <div className="relative pl-16">

            <div className="absolute left-[11px] top-5 w-5 h-5 rounded-full bg-red-700 border-4 border-white shadow-md"></div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg">

              <h3 className="text-3xl font-bold text-[#0D1F35] mb-2">
                Service Expansion
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Expanded consultancy services into infrastructure
                development, engineering surveys, road planning,
                water supply, urban development, environmental
                assessments, and project supervision.
              </p>

            </div>
          </div>

          {/* Item 3 */}
          <div className="relative pl-16">

            <div className="absolute left-[11px] top-5 w-5 h-5 rounded-full bg-red-700 border-4 border-white shadow-md"></div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg">

              <h3 className="text-3xl font-bold text-[#0D1F35] mb-2">
                Government Projects
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Successfully delivered consultancy and engineering
                solutions for municipalities, DUDBC, infrastructure
                projects, planning, and public development initiatives
                across Nepal.
              </p>

            </div>
          </div>

          {/* Item 4 */}
          <div className="relative pl-16">

            <div className="absolute left-[11px] top-5 w-5 h-5 rounded-full bg-red-700 border-4 border-white shadow-md"></div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg">

              <h3 className="text-3xl font-bold text-[#0D1F35] mb-2">
                Present
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                Continuing multidisciplinary engineering consultancy
                with a commitment to technical excellence, sustainable
                development, and innovative project delivery in Nepal.
              </p>

            </div>
          </div>

        </div>
      </div>

      {/* Leadership */}
      <div className="mb-12 max-w-3xl">

        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-2 rounded-full border border-red-200 bg-red-50 text-red-700">
          Leadership
        </span>

        <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1F35] mb-4">
          Directors & Management
        </h2>

        <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
          Our leadership team brings years of experience in engineering,
          consultancy, infrastructure planning, and project management.
        </p>

      </div>

      {/* Director Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

        {/* Card 1 */}
        <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-gray-200 hover:border-red-700 duration-300 transition-all hover:shadow-xl group">

          <div className="relative overflow-hidden">

            <img
              src={director1}
              alt="Er. Pushkar Malla"
              className="w-full h-72 object-cover object-top group-hover:scale-105 duration-500"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0D1F35]/90 to-transparent p-4">
              <h3 className="text-lg font-semibold text-white">
                Er. Pushkar Malla
              </h3>

              <p className="text-red-300 text-sm">
                Managing Director
              </p>
            </div>

          </div>

          <div className="p-6">
            <p className="text-sm text-gray-500 leading-relaxed">
              Leading organizational growth, engineering consultancy,
              and sustainable infrastructure planning.
            </p>
          </div>

        </div>

        {/* Card 2 */}
        <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-gray-200 hover:border-red-700 duration-300 transition-all hover:shadow-xl group">

          <div className="relative overflow-hidden">

            <img
              src={director2}
              alt="Mr. Madhukar Bhattachan"
              className="w-full h-72 object-cover object-top group-hover:scale-105 duration-500"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0D1F35]/90 to-transparent p-4">
              <h3 className="text-lg font-semibold text-white">
                Mr. Madhukar Bhattachan
              </h3>

              <p className="text-red-300 text-sm">
                Executive Director
              </p>
            </div>

          </div>

          <div className="p-6">
            <p className="text-sm text-gray-500 leading-relaxed">
              Supporting operational excellence, consultancy services,
              and project coordination.
            </p>
          </div>

        </div>

        {/* Card 3 */}
        <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-gray-200 hover:border-red-700 duration-300 transition-all hover:shadow-xl group">

          <div className="relative overflow-hidden">

            <img
              src={director3}
              alt="Er. Jay Singh"
              className="w-full h-72 object-cover object-top group-hover:scale-105 duration-500"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0D1F35]/90 to-transparent p-4">
              <h3 className="text-lg font-semibold text-white">
                Er. Jay Singh
              </h3>

              <p className="text-red-300 text-sm">
                Business Development Manager
              </p>
            </div>

          </div>

          <div className="p-6">
            <p className="text-sm text-gray-500 leading-relaxed">
              Managing business growth, partnerships, and strategic
              project development initiatives.
            </p>
          </div>

        </div>

      </div>
    </>
  )
}

export default AboutBackground