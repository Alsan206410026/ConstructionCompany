import React, { useEffect } from 'react'
import Fr from '../FrontendLayout/Fr'
import { useParams } from 'react-router-dom'
import { projects } from './ProjectsData'
import { FaRunning } from 'react-icons/fa'

function ProjectDescription() {
  const { id } = useParams()

  const project = projects.find(
    (p) => p.id === parseInt(id)
  )

  // Scroll to top
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [])

  // If project not found
  if (!project) {
    return (
      <Fr>
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-3xl font-bold text-red-500">
            Project Not Found
          </h1>
        </div>
      </Fr>
    )
  }

  return (
    <Fr>
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 justify-around items-center">

          {/* Left Side Image */}
          <div className="flex-1">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-auto rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Right Side Content */}
          <div className="flex-1 relative">

            <h1 className="text-4xl font-bold text-red-600 mb-4">
              {project.title}
            </h1>

            <p className="text-slate-600 leading-8 mb-8">
              {project.description}
            </p>

            {/* Project Info */}
            <div className="space-y-4 mb-10">
              <div>
                <span className="font-semibold text-black">
                  Budget:
                </span>{' '}
                {project.budget}
              </div>

              <div>
                <span className="font-semibold text-black">
                  JV:
                </span>{' '}
                {project.jv}
              </div>

              <div>
                <span className="font-semibold text-black">
                  Project Code:
                </span>{' '}
                {project.code}
              </div>

              <div>
                <span className="font-semibold text-black">
                  Status:
                </span>{' '}
                {project.status}
              </div>
            </div>

            {/* Timeline */}
            <div className="relative pl-12 mt-10">

              {/* Vertical Line */}
              <div className="absolute left-4 top-0 h-full w-[2px] bg-gradient-to-b from-[#0D1F35] via-red-700 to-red-200"></div>

              {/* Start Date */}
              <div className="relative mb-10">
                <div className="absolute left-[-38px] top-1 w-4 h-4 rounded-full bg-[#0D1F35]"></div>

                <h3 className="font-bold text-lg text-[#0D1F35]">
                  {`${project.status === 'Pending' ? 'Expected Start Date' : 'Start Date'}`}
                </h3>

                <p className="text-slate-600">
                  {project.startDate}
                </p>
              </div>

              {/* End Date */}
              <div className="relative">
                <div className={`absolute left-[-38px] top-1 w-4 h-4 rounded-full  ${project.status === 'Completed' ? 'bg-green-600' : 'bg-red-600'}`}></div>

                <h3 className={`font-bold text-lg  ${project.status === 'Completed' ? 'text-green-600' : 'text-red-600'}`}>
                  {`${project.status === 'Completed' ? 'Completion Date' : 'Expected Completion Date'}`}
                </h3>

                <p className="text-slate-600">
                  {project.endDate}
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>
    </Fr>
  )
}

export default ProjectDescription