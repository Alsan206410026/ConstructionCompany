import React from 'react'
import { useForm } from 'react-hook-form'
import Fr from '../FrontendLayout/Fr'
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons'

import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faYoutube
} from '@fortawesome/free-brands-svg-icons'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import frontpage from '../assets/photo/frontpage.png'

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    reset()
  }

  return (
    <Fr>
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-tl from-[#1A3254] to-[#0A1828]">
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
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
            <span>Home</span>
            <span className="text-red-500 font-semibold">{'>'}</span>
            <span className="text-red-500 font-medium">
              Contact Us
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase">
            GET IN TOUCH WITH US
          </h1>

          <p className="text-slate-300 mt-4 max-w-2xl text-sm sm:text-base leading-7">
            Have a project in mind? Our engineering and consultancy
            team is ready to discuss your project requirements.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[#F7F9FB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Left Side */}
            <div className="space-y-4">

              <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-4 hover:border-red-300 duration-300">
                <div className="w-10 h-10 rounded-lg bg-[#0D1F35] flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-red-500"
                  />
                </div>

                <div>
                  <h4 className="font-black text-[#0D1F35] text-lg">
                    Call Us
                  </h4>

                  <p className="text-slate-700 text-sm">
                    +977-XXXXXXXXXX
                  </p>

                  <p className="text-slate-400 text-xs mt-1">
                    Sunday – Friday
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-4 hover:border-red-300 duration-300">
                <div className="w-10 h-10 rounded-lg bg-[#0D1F35] flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-red-500"
                  />
                </div>

                <div>
                  <h4 className="font-black text-[#0D1F35] text-lg">
                    Email Us
                  </h4>

                  <p className="text-slate-700 text-sm">
                    info@company.com
                  </p>

                  <p className="text-slate-400 text-xs mt-1">
                    We reply within 24 hours
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-4 hover:border-red-300 duration-300">
                <div className="w-10 h-10 rounded-lg bg-[#0D1F35] flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-red-500"
                  />
                </div>

                <div>
                  <h4 className="font-black text-[#0D1F35] text-lg">
                    Office Address
                  </h4>

                  <p className="text-slate-700 text-sm">
                    Kathmandu, Nepal
                  </p>

                  <p className="text-slate-400 text-xs mt-1">
                    Engineering Consultancy Office
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-start gap-4 hover:border-red-300 duration-300">
                <div className="w-10 h-10 rounded-lg bg-[#0D1F35] flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="text-red-500"
                  />
                </div>

                <div>
                  <h4 className="font-black text-[#0D1F35] text-lg">
                    Working Hours
                  </h4>

                  <p className="text-slate-700 text-sm">
                    Sun – Fri : 10:00 AM – 5:00 PM
                  </p>

                  <p className="text-slate-400 text-xs mt-1">
                    Saturday Closed
                  </p>
                </div>
              </div>

              {/* Social */}
              <div className="bg-[#0D1F35] rounded-xl p-5">
                <h4 className="text-white font-black text-lg mb-4">
                  FOLLOW US
                </h4>

                <div className="flex gap-3">
                  {[
                    faFacebookF,
                    faInstagram,
                    faLinkedinIn,
                    faYoutube
                  ].map((icon, index) => (
                    <a
                      key={index}
                      href="/"
                      className="w-10 h-10 rounded-lg bg-white/10 hover:bg-red-500 duration-300 flex items-center justify-center"
                    >
                      <FontAwesomeIcon
                        icon={icon}
                        className="text-white"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm">
                <h2 className="text-4xl font-black text-[#0D1F35] mb-2">
                  SEND US A MESSAGE
                </h2>

                <p className="text-slate-500 text-sm mb-8">
                  Fill out the form and our team will
                  get back to you soon.
                </p>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        {...register('fullName', {
                          required: 'Full name is required'
                        })}
                        className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                      />

                      {errors.fullName && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="email"
                        placeholder="Email Address"
                        {...register('email', {
                          required: 'Email is required'
                        })}
                        className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      placeholder="Phone Number"
                      {...register('phone')}
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                    />

                    <select
                      {...register('service')}
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500"
                    >
                      <option value="">
                        Select Service
                      </option>
                      <option>Construction Consultancy</option>
                      <option>Project Supervision</option>
                      <option>Engineering Solutions</option>
                      <option>Infrastructure Development</option>
                    </select>
                  </div>

                  <textarea
                    rows="5"
                    placeholder="Write your message..."
                    {...register('message', {
                      required: 'Message is required'
                    })}
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none resize-none focus:border-red-500"
                  ></textarea>

                  <button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-lg font-black flex items-center justify-center gap-2 duration-300"
                  >
                    SEND MESSAGE
                    <FontAwesomeIcon icon={faPaperPlane} />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="mt-10 rounded-2xl overflow-hidden h-[350px] border border-slate-200 shadow-sm">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.3840471012923!2d85.34867227554048!3d27.705426276183683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19928d9d83cd%3A0x91442dfebe3bc51e!2sCode%20for%20Core%20Innovation!5e0!3m2!1sen!2snp!4v1779615201816!5m2!1sen!2snp" className="w-full h-full border-0"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>

        </div>
      </section>
    </Fr>
  )
}

export default Contact