import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faEye,
  faStar,
  faShieldAlt
} from '@fortawesome/free-solid-svg-icons'
import image from '../assets/photo/frontpage.png'

function AboutUS() {
  return (
    <>
      {/* Top Content */}
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

        {/* Left Content */}
        <div>

          <div className="mb-12">

            <span
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-3 px-3 py-1 rounded-full border"
              style={{
                color: 'rgb(239, 68, 68)',
                borderColor: 'rgba(239, 68, 68, 0.35)',
                background: 'rgba(239, 68, 68, 0.08)'
              }}
            >
              About Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-black leading-tight mb-4 text-[#0D1F35]">
              Engineering Excellence
              <br />
              Built On Trust
            </h2>

            <p className="text-base lg:text-lg max-w-2xl text-slate-500">
              We are a professional engineering and consultancy company
              focused on delivering practical, reliable, and technically
              sound solutions in construction, infrastructure, and project
              management through experienced planning and execution.
            </p>

          </div>

          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            Our team works on engineering planning, technical
            consultancy, supervision, and project coordination with a
            strong focus on quality, safety, and efficient execution.
            We aim to provide solutions that meet project requirements
            while maintaining professional standards and long-term value.
          </p>

          <p className="text-slate-600 text-sm leading-relaxed">
            By combining technical knowledge, field experience, and
            structured project management, we support clients in
            completing engineering and infrastructure projects with
            transparency, accuracy, and dependable service.
          </p>

        </div>

        {/* Right Image */}
        <img
          src={image}
          alt="Engineering and Infrastructure"
          className="w-full h-96 object-cover rounded-xl shadow-xl"
        />

      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Vision */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">

          <div className="w-12 h-12 rounded-lg bg-[#0D1F35] flex items-center justify-center mb-5">
            <FontAwesomeIcon
              icon={faEye}
              className="text-white text-xl"
            />
          </div>

          <h3 className="text-2xl font-black text-[#0D1F35] mb-3">
            Our Vision
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed">
            To build a reputation as a dependable engineering and
            consultancy company known for practical solutions,
            professional service, and quality project delivery.
          </p>

        </div>

        {/* Mission */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">

          <div className="w-12 h-12 rounded-lg bg-[#0D1F35] flex items-center justify-center mb-5">
            <FontAwesomeIcon
              icon={faStar}
              className="text-white text-xl"
            />
          </div>

          <h3 className="text-2xl font-black text-[#0D1F35] mb-3">
            Our Mission
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed">
            To provide reliable engineering consultancy, project
            supervision, and technical support while maintaining
            professionalism, quality standards, and client trust.
          </p>

        </div>

        {/* Values */}
        <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">

          <div className="w-12 h-12 rounded-lg bg-[#0D1F35] flex items-center justify-center mb-5">
            <FontAwesomeIcon
              icon={faShieldAlt}
              className="text-white text-xl"
            />
          </div>

          <h3 className="text-2xl font-black text-[#0D1F35] mb-3">
            Our Values
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed">
            We value professionalism, responsibility, transparency,
            technical accuracy, and commitment to delivering work
            with consistency and integrity.
          </p>

        </div>

      </div>
    </>
  )
}

export default AboutUS