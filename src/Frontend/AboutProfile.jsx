import React from 'react'

function AboutProfile() {
  return (
    <>
      <section className="py-20">

        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-4 px-4 py-2 rounded-full bg-red-100 text-red-700 border border-red-200">
            Company Profile
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1F35] mb-4 leading-tight">
            Malla & Group Engineering Associates Pvt. Ltd.
          </h2>

          <p className="text-gray-600 text-base lg:text-lg leading-relaxed">
            Professional engineering consultancy committed to planning,
            supervision, infrastructure development, and sustainable
            engineering solutions across Nepal.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Left Content */}
          <div className="lg:col-span-2">

            {/* About Card */}
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-8 hover:border-red-700 duration-300 transition-all hover:shadow-lg mb-10">

              <p className="text-gray-600 leading-relaxed mb-5">
                Malla & Group Engineering Associates Pvt. Ltd. was
                established in 2072 B.S. (2015 A.D.) with the objective
                of delivering reliable engineering consultancy, planning,
                supervision, and project management services across Nepal.
              </p>

              <p className="text-gray-600 leading-relaxed mb-5">
                The company specializes in infrastructure planning,
                engineering surveys, road construction consultancy,
                water supply systems, urban development, environmental
                studies, and project supervision for both government
                and private sector projects.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Through technical expertise, field experience, and
                professional project coordination, the organization
                continues to contribute toward sustainable and effective
                infrastructure development in Nepal.
              </p>

              <button className="mt-8 bg-red-700 hover:bg-red-800 text-white font-semibold px-6 py-3 rounded-lg transition duration-300">
                Download Company Profile PDF
              </button>
            </div>

            {/* Services / Expertise */}
            <div>
              <h3 className="text-3xl font-bold text-[#0D1F35] mb-6">
                Areas of Expertise
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">

                {[
                  {
                    title: 'Engineering Consultancy',
                    desc: 'Professional consultancy and technical guidance for engineering projects.'
                  },
                  {
                    title: 'Project Supervision',
                    desc: 'Monitoring and supervising construction and infrastructure projects.'
                  },
                  {
                    title: 'Infrastructure Planning',
                    desc: 'Roads, water supply, urban planning, and public infrastructure services.'
                  },
                  {
                    title: 'Engineering Surveys',
                    desc: 'Field survey, site inspection, and technical project assessment.'
                  },
                  {
                    title: 'Environmental Studies',
                    desc: 'Environmental assessments and sustainable project planning.'
                  },
                  {
                    title: 'Project Management',
                    desc: 'Efficient planning, coordination, and execution support.'
                  }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg"
                  >
                    <h4 className="text-xl font-bold text-[#0D1F35] mb-2">
                      {item.title}
                    </h4>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* Right Side */}
          <div>

            {/* Company Overview */}
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-7 mb-6 hover:border-red-700 duration-300 transition-all hover:shadow-lg">

              <h3 className="text-2xl font-bold text-[#0D1F35] mb-6">
                Company Overview
              </h3>

              {[
                ['Established', '2072 B.S. (2015 A.D.)'],
                ['Location', 'Nepal'],
                ['Sector', 'Engineering Consultancy'],
                ['Specialization', 'Infrastructure Development'],
                ['Services', 'Planning & Supervision'],
                ['Focus', 'Sustainable Engineering']
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between py-4 border-b border-gray-200 last:border-0"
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

            {/* Contact Card */}
            <div className="bg-red-700 rounded-2xl p-7 text-white">

              <h4 className="text-2xl font-bold mb-3">
                Need Consultation?
              </h4>

              <p className="text-red-100 leading-relaxed mb-5">
                Contact our professional engineering team for project
                planning, consultancy, and supervision services.
              </p>

              <button className="w-full bg-white text-red-700 font-semibold py-3 rounded-lg hover:bg-gray-100 transition duration-300">
                Contact Us
              </button>

            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default AboutProfile