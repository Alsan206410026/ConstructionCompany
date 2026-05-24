import React from 'react'
import Fr from '../FrontendLayout/Fr'
import frontpage from '../assets/photo/frontpage.png'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faEye,
    faPersonDigging,
    faWrench,
    faBuilding,
    faFileAlt,
    faRulerCombined,
    faCalendar,
    faCheck,
    faUsers,
    faStar,
    faArrowRight
} from '@fortawesome/free-solid-svg-icons'


function Home() {
    const date = new Date()

    return (
        <>
            <Fr>
                {/* top Section */}

<section className="border-b-2 border-b-gray-200 border-l-4 border-l-red-500 bg-gray-50">

    <div className="relative min-h-screen w-full overflow-hidden [clip-path:polygon(0_0,100%_0,100%_95%,0_100%)]">

        {/* Background Image */}
        <img 
            className="absolute inset-0 h-full w-full object-cover"
            src={frontpage}
            alt="Front Page"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A3254] to-[#0A1828]/80 mix-blend-multiply"></div>

        {/* Content */}
        <div id="content" className="relative z-10 flex min-h-screen items-center py-24 sm:py-20">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 text-white">

                <div className="max-w-xl lg:max-w-3xl xl:max-w-4xl space-y-2 sm:space-y-4 md:space-y-5 lg:space-y-6">

                    {/* Small Heading */}
                    <p className="text-red-500 uppercase tracking-[2px] sm:tracking-[4px] text-[10px] xs:text-xs sm:text-sm lg:text-base font-xl font-semibold">
                        Engineering Excellence Since 2015
                    </p>

                    {/* Main Heading */}
                    <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.15] md:leading-tight lg:leading-[1.1] max-w-4xl">
                        Engineering Progress For Sustainable Development
                    </h1>

                    {/* Description */}
                    <p className="text-gray-300 text-xs sm:text-sm md:text-lg leading-5 sm:leading-6 md:leading-7 lg:leading-8 max-w-2xl">
                        Malla & Group Engineering Associates Pvt. Ltd.
                        delivers sustainable engineering, planning,
                        infrastructure, surveying, and consultancy
                        services across Nepal with technical expertise,
                        innovation, and long-term development goals.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 pt-2">

                        <NavLink
                            to="/about"
                            className="bg-red-600 hover:bg-red-700 px-4 sm:px-7 py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-300 text-center w-full sm:w-fit text-sm sm:text-base"
                        >
                            Explore More
                        </NavLink>

                        <NavLink
                            to="/contact"
                            className="border border-white hover:bg-white hover:text-[#0D1F35] px-4 sm:px-7 py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-300 text-center w-full sm:w-fit text-sm sm:text-base"
                        >
                            Contact Us
                        </NavLink>

                    </div>

                    {/* Stats Section */}
                    <div className="border-t border-gray-400/50 pt-5 sm:pt-6 mt-6 sm:mt-8 lg:mt-10">

                        <ul className="flex sm:flex gap-4 sm:gap-8 md:gap-12 lg:gap-16">

                            <li>
                                <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-red-500">
                                    {date.getFullYear() - 2015}+
                                </h1>
                                <p className="text-gray-300 text-[11px] sm:text-sm md:text-base">
                                    Years Experience
                                </p>
                            </li>

                            <li>
                                <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-red-500">
                                    100+
                                </h1>
                                <p className="text-gray-300 text-[11px] sm:text-sm md:text-base">
                                    Engineering Projects
                                </p>
                            </li>

                            <li className="col-span-2 sm:col-span-1">
                                <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-red-500">
                                    25+
                                </h1>
                                <p className="text-gray-300 text-[11px] sm:text-sm md:text-base">
                                    Govt. & Institutional Clients
                                </p>
                            </li>

                        </ul>

                    </div>

                </div>
            </div>
        </div>

    </div>
</section>

{/* who we are */}
<section className="py-16 sm:py-20 lg:py-24 bg-[#F7F9FB] border-b border-gray-200 bg-gray-50">

    <div className="container mx-auto px-5 sm:px-8 lg:px-16">

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left Image */}
            <div className="relative order-2 lg:order-1">

                {/* Border Decoration */}
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-red-500/20 rounded-xl"></div>

                {/* Main Image */}
                <img
                    src={frontpage}
                    alt="About Company"
                    className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-xl shadow-xl relative z-10"
                />

                {/* Experience Box */}
                <div className="absolute bottom-5 right-5 bg-[#0D1F35] text-white rounded-xl p-4 sm:p-5 z-20 shadow-2xl border border-white/10">

                    <h1 className="text-3xl sm:text-4xl font-bold text-red-500 leading-none">
                        {date.getFullYear() - 2015}+
                    </h1>

                    <p className="text-[11px] sm:text-xs uppercase tracking-wider text-gray-300 mt-1 leading-5">
                        Years Of <br />
                        Excellence
                    </p>

                </div>

                {/* Decorative Shape */}
                <div className="absolute -bottom-5 -left-5 w-20 h-20 sm:w-28 sm:h-28 bg-red-500/10 rounded-xl"></div>

            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2 space-y-3  sm:space-y-4 lg:space-y-5">

                {/* Small Heading */}
                <p className="text-red-500 uppercase tracking-[3px] sm:tracking-[4px] text-xs sm:text-sm lg:text-base font-medium">
                    Company Overview
                </p>

                {/* Main Heading */}
                <h2 className="text-xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] lg:leading-[1.1] text-[#0D1F35]">
                    Trusted Engineering Partner
                    <br />
                    In Sustainable Development
                </h2>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 max-w-2xl">
                    Established in 2015, Malla & Group Engineering
                    Associates Pvt. Ltd. is a multidisciplinary consulting
                    firm delivering engineering, surveying, planning,
                    infrastructure supervision, environmental studies,
                    and technical consultancy services across Nepal
                    for sustainable development.
                </p>

                {/* Features */}
                <div className="space-y-3 pt-2">

                    <div className="flex items-start gap-3">
                        <span className="text-red-500 font-bold text-lg">
                            ✓
                        </span>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                            Multidisciplinary engineering consultancy services
                        </p>
                    </div>

                    <div className="flex items-start gap-3">
                        <span className="text-red-500 font-bold text-lg">
                            ✓
                        </span>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                            Urban & rural infrastructure development expertise
                        </p>
                    </div>

                    <div className="flex items-start gap-3">
                        <span className="text-red-500 font-bold text-lg">
                            ✓
                        </span>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                            Surveying, planning & technical supervision
                        </p>
                    </div>

                    <div className="flex items-start gap-3">
                        <span className="text-red-500 font-bold text-lg">
                            ✓
                        </span>
                        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                            Trusted engineering professionals since 2015
                        </p>
                    </div>

                </div>

                {/* Button */}
                <div className="pt-3">
                    <NavLink
                        to="/about"
                        className="inline-flex items-center bg-[#0D1F35] hover:bg-[#1A3254] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base"
                    >
                        Learn More
                    </NavLink>
                </div>

            </div>

        </div>
    </div>

</section>

{/* Services Section */}
<section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-gray-200">

    <div className="container mx-auto px-5 sm:px-8 lg:px-16">

        {/* Heading */}
        <div className="text-center mb-12">

            <p className="inline-block text-red-500 uppercase tracking-[3px] sm:tracking-[4px] text-xs sm:text-sm font-medium mb-3">
                What We Offer
            </p>

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] lg:leading-[1.1] text-[#0D1F35]">
                Professional Engineering &
                <br />
                Technical Consultancy Services
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-6 lg:leading-8 max-w-2xl mx-auto mt-4">
                We provide integrated engineering, surveying,
                infrastructure supervision, environmental studies,
                urban planning, and technical consultancy services
                for sustainable development across Nepal.
            </p>

        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {/* Card 1 */}
            <div className="group bg-[#F7F9FB] hover:bg-[#0D1F35] border border-slate-100 hover:border-[#0D1F35] rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer">

                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-red-500/10 group-hover:bg-red-500 transition-all duration-300">
                    <span className="text-red-500 group-hover:text-white text-xl transition-all duration-300">
                        <FontAwesomeIcon icon={faPersonDigging} style={{ color: "rgb(255,255,255)" }} />
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0D1F35] group-hover:text-white mb-3 transition-all duration-300">
                    Urban Planning & Land Pooling
                </h3>

                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-all duration-300">
                    Professional urban planning, land pooling,
                    and municipal development solutions for
                    sustainable and organized growth.
                </p>

                <div className="mt-5 text-red-500 text-sm font-semibold">
                    <NavLink to="/services">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                </div>

            </div>

            {/* Card 2 */}
            <div className="group bg-[#F7F9FB] hover:bg-[#0D1F35] border border-slate-100 hover:border-[#0D1F35] rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer">

                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-red-500/10 group-hover:bg-red-500 transition-all duration-300">
                    <span className="text-red-500 group-hover:text-white text-xl transition-all duration-300">
                        <FontAwesomeIcon icon={faEye} style={{ color: "rgb(255,255,255)" }} />
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0D1F35] group-hover:text-white mb-3 transition-all duration-300">
                    Infrastructure Supervision
                </h3>

                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-all duration-300">
                    Technical supervision and quality monitoring
                    for roads, drainage, water supply, and
                    infrastructure development projects.
                </p>

                <div className="mt-5 text-red-500 text-sm font-semibold">
                    <NavLink to="/services">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                </div>

            </div>

            {/* Card 3 */}
            <div className="group bg-[#F7F9FB] hover:bg-[#0D1F35] border border-slate-100 hover:border-[#0D1F35] rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer">

                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-red-500/10 group-hover:bg-red-500 transition-all duration-300">
                    <span className="text-red-500 group-hover:text-white text-xl transition-all duration-300">
                        <FontAwesomeIcon icon={faWrench} style={{ color: "rgb(255,255,255)" }} />
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0D1F35] group-hover:text-white mb-3 transition-all duration-300">
                    Surveying & Mapping
                </h3>

                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-all duration-300">
                    Engineering survey, GIS mapping,
                    topographical studies, and technical
                    measurements for project planning.
                </p>

                <div className="mt-5 text-red-500 text-sm font-semibold">
                    <NavLink to="/services">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                </div>

            </div>

            {/* Card 4 */}
            <div className="group bg-[#F7F9FB] hover:bg-[#0D1F35] border border-slate-100 hover:border-[#0D1F35] rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer">

                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-red-500/10 group-hover:bg-red-500 transition-all duration-300">
                    <span className="text-red-500 group-hover:text-white text-xl transition-all duration-300">
                        <FontAwesomeIcon icon={faBuilding} style={{ color: "rgb(255,255,255)" }} />
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0D1F35] group-hover:text-white mb-3 transition-all duration-300">
                    Building Compliance
                </h3>

                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-all duration-300">
                    Building bye-laws compliance,
                    approval support, and technical
                    consultancy for safe development.
                </p>

                <div className="mt-5 text-red-500 text-sm font-semibold">
                    <NavLink to="/services">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                </div>

            </div>

            {/* Card 5 */}
            <div className="group bg-[#F7F9FB] hover:bg-[#0D1F35] border border-slate-100 hover:border-[#0D1F35] rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer">

                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-red-500/10 group-hover:bg-red-500 transition-all duration-300">
                    <span className="text-red-500 group-hover:text-white text-xl transition-all duration-300">
                        <FontAwesomeIcon icon={faFileAlt} style={{ color: "rgb(255,255,255)" }} />
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0D1F35] group-hover:text-white mb-3 transition-all duration-300">
                    Environmental Study
                </h3>

                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-all duration-300">
                    Environmental impact assessments,
                    socio-economic studies, and
                    sustainability-focused consultancy.
                </p>

                <div className="mt-5 text-red-500 text-sm font-semibold">
                    <NavLink to="/services">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                </div>

            </div>

            {/* Card 6 */}
            <div className="group bg-[#F7F9FB] hover:bg-[#0D1F35] border border-slate-100 hover:border-[#0D1F35] rounded-xl p-6 sm:p-7 transition-all duration-300 cursor-pointer">

                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 bg-red-500/10 group-hover:bg-red-500 transition-all duration-300">
                    <span className="text-red-500 group-hover:text-white text-xl transition-all duration-300">
                        <FontAwesomeIcon icon={faRulerCombined} style={{ color: "rgb(255,255,255)" }} />
                    </span>
                </div>

                <h3 className="text-xl font-bold text-[#0D1F35] group-hover:text-white mb-3 transition-all duration-300">
                    Geotechnical Assessment
                </h3>

                <p className="text-slate-500 group-hover:text-slate-300 text-sm leading-relaxed transition-all duration-300">
                    Soil investigation, geological
                    analysis, and geotechnical studies
                    for safer infrastructure development.
                </p>

                <div className="mt-5 text-red-500 text-sm font-semibold">
                    <NavLink to="/services">
                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                    </NavLink>
                </div>

            </div>

        </div>

        {/* Button */}
        <div className="text-center mt-12">
            <NavLink
                to="/services"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
                View All Services →
            </NavLink>
        </div>

    </div>
</section>
                
{/* Company Records Section */}
<section className="py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-br from-[#0A1828] to-[#1A3254]">

    {/* Grid Background */}
    <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

    <div className="container mx-auto px-5 sm:px-8 lg:px-16 relative z-10">

        {/* Heading */}
        <div className="text-center mb-12">

            <p className="text-red-500 uppercase tracking-[3px] sm:tracking-[4px] text-xs sm:text-sm font-medium mb-3">
                Company Records
            </p>

            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] lg:leading-[1.1]">
                Numbers That Speak
                <br />
                For Themselves
            </h2>

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-6 lg:leading-8 max-w-2xl mx-auto mt-4">
                Years of delivering engineering excellence,
                quality construction, and trusted services
                to clients across multiple industries.
            </p>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">

            {/* Experience */}
            <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-7 hover:bg-white/10 transition-all duration-300">

                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-red-500/30 bg-red-500/10 flex items-center justify-center">
                    <span className="text-red-500 text-2xl">
                        <FontAwesomeIcon icon={faCalendar} style={{ color: "rgb(255, 255, 255)" }} />
                    </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    {date.getFullYear() - 2015}+
                </h1>

                <p className="text-gray-300 text-xs sm:text-sm">
                    Years of Experience
                </p>

            </div>

            {/* Projects */}
            <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-7 hover:bg-white/10 transition-all duration-300">

                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-red-500/30 bg-red-500/10 flex items-center justify-center">
                    <span className="text-red-500 text-2xl">
                        <FontAwesomeIcon icon={faCheck} style={{ color: "rgb(255, 255, 255)" }} />
                    </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    250+
                </h1>

                <p className="text-gray-300 text-xs sm:text-sm">
                    Completed Projects
                </p>

            </div>

            {/* Experts */}
            <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-7 hover:bg-white/10 transition-all duration-300">

                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-red-500/30 bg-red-500/10 flex items-center justify-center">
                    <span className="text-red-500 text-2xl">
                        <FontAwesomeIcon icon={faUsers} style={{ color: "rgb(255, 255, 255)" }} />
                    </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    90+
                </h1>

                <p className="text-gray-300 text-xs sm:text-sm">
                    Expert Consultants
                </p>

            </div>

            {/* Clients */}
            <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-7 hover:bg-white/10 transition-all duration-300">

                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-red-500/30 bg-red-500/10 flex items-center justify-center">
                    <span className="text-red-500 text-2xl">
                        <FontAwesomeIcon icon={faStar} style={{ color: "rgb(255, 255, 255)" }} />
                    </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                    150+
                </h1>

                <p className="text-gray-300 text-xs sm:text-sm">
                    Happy Clients
                </p>

            </div>

        </div>

    </div>

</section>


{/* Our Clients Section */}
<section className="py-20 bg-[#F7F9FB]">
  <div className="container mx-auto px-6">

    {/* Section Heading */}
    <div className="text-center mb-14">
      <span className="inline-block text-red-600 border border-red-600/30 bg-red-600/10 text-xs uppercase tracking-[3px] px-4 py-2 rounded-full font-semibold mb-4">
        Our Clients
      </span>

      <h2 className="text-4xl lg:text-5xl font-bold text-[#0D1F35] mb-5">
        Trusted By Our Valuable Clients
      </h2>

      <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
        We proudly work with government organizations, private companies,
        contractors, and infrastructure sectors delivering trusted
        engineering, consultancy, and project supervision services.
      </p>
    </div>

    {/* Clients Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Department of Roads
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Nepal Electricity Authority
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Urban Development Project
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Metropolitan City Office
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Smart Infrastructure Pvt. Ltd.
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Civil Engineering Solutions
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          National Reconstruction Authority
        </h3>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center hover:border-[#C8922A] hover:shadow-md duration-300 cursor-pointer">
        <h3 className="text-[#0D1F35] font-semibold text-lg">
          Future Build Developers
        </h3>
      </div>

    </div>
  </div>
</section>

            </Fr>
        </>
    )
}

export default Home