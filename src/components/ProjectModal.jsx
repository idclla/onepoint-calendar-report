
import { useState, useEffect } from 'react'
import {
  X,
  CalendarDays,
  Building2,
  Wallet,
  FileText,
  Paperclip,
  ArrowLeft,
  Clock3
} from 'lucide-react'
import { format } from 'date-fns'

export default function ProjectModal({
  date,
  projects,
  initialProject,
  onClose
}) {
  const [selectedProject, setSelectedProject] = useState(
    initialProject || null
  )

  useEffect(() => {
    setSelectedProject(initialProject || null)
  }, [initialProject, date])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  if (!date) return null

  const formattedDate = format(
    new Date(`${date}T00:00:00`),
    'EEEE, MMMM d, yyyy'
  )

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-[2px] flex items-center justify-center p-4"
      onMouseDown={onClose}
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-[540px] rounded-xl border border-zinc-200 shadow-xl overflow-hidden"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100">

          <div className="flex items-center gap-3">

            {selectedProject && (
              <button
                onClick={() => setSelectedProject(null)}
                className="w-8 h-8 border border-zinc-200 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-50"
              >
                <ArrowLeft size={16} />
              </button>
            )}

            <div>
              <p className="text-[10px] text-zinc-400 uppercase tracking-wider">
                {selectedProject ? 'Project Details' : 'Daily Schedule'}
              </p>

              <h2 className="text-sm font-semibold text-zinc-900 mt-1">
                {selectedProject
                  ? selectedProject.title
                  : formattedDate}
              </h2>
            </div>

          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X size={18} />
          </button>

        </div>

        {/* CONTENT */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">

          {selectedProject ? (

            /* PROJECT DETAILS */
            <div className="space-y-6">

              {/* TITLE */}
              <div>
                <div className="flex items-center gap-2 mb-3">

                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor: selectedProject.color || '#71717a'
                    }}
                  />

                  <span className="text-xs text-zinc-500">
                    {selectedProject.company}
                  </span>

                </div>

                <h3 className="text-xl font-semibold text-zinc-900">
                  {selectedProject.title}
                </h3>

                <p className="text-xs text-zinc-400 mt-2">
                  Project information and schedule
                </p>
              </div>

              {/* COMPANY AND COST */}
              <div className="grid grid-cols-2 gap-3">

                <div className="border border-zinc-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-zinc-400 mb-3">
                    <Building2 size={15} />
                    <span className="text-[10px]">Company</span>
                  </div>

                  <p className="text-xs font-medium text-zinc-800">
                    {selectedProject.company}
                  </p>
                </div>

                <div className="border border-zinc-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-zinc-400 mb-3">
                    <Wallet size={15} />
                    <span className="text-[10px]">Project Cost</span>
                  </div>

                  <p className="text-xs font-medium text-zinc-800">
                    {selectedProject.cost
                      ? `₱${Number(selectedProject.cost).toLocaleString()}`
                      : 'Not specified'}
                  </p>
                </div>

              </div>

              {/* DATE */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CalendarDays size={15} className="text-zinc-400" />

                  <p className="text-xs font-medium text-zinc-700">
                    Scheduled Date
                  </p>
                </div>

                <p className="text-xs text-zinc-500 pl-6">
                  {formattedDate}
                </p>
              </div>

              {/* DESCRIPTION */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FileText size={15} className="text-zinc-400" />

                  <p className="text-xs font-medium text-zinc-700">
                    Description
                  </p>
                </div>

                <div className="bg-zinc-50 border border-zinc-100 rounded-lg p-4">
                  <p className="text-xs text-zinc-600 leading-6 whitespace-pre-wrap">
                    {selectedProject.description ||
                      'No description provided.'}
                  </p>
                </div>
              </div>

              {/* ATTACHMENTS */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Paperclip size={15} className="text-zinc-400" />

                  <p className="text-xs font-medium text-zinc-700">
                    Attachments
                  </p>
                </div>

                {selectedProject.files?.length > 0 ? (

                  <div className="space-y-2">
                    {selectedProject.files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 border border-zinc-200 rounded-lg p-3"
                      >
                        <Paperclip size={14} className="text-zinc-400" />

                        <p className="text-xs text-zinc-600 truncate">
                          {file}
                        </p>
                      </div>
                    ))}
                  </div>

                ) : (

                  <p className="text-xs text-zinc-400">
                    No attachments available.
                  </p>

                )}
              </div>

              {/* COLOR */}
              <div className="flex items-center justify-between border-t border-zinc-100 pt-4">

                <p className="text-xs text-zinc-500">
                  Company Color Indicator
                </p>

                <div className="flex items-center gap-2">
                  <span
                    className="w-4 h-4 rounded-full border border-black/10"
                    style={{
                      backgroundColor: selectedProject.color || '#71717a'
                    }}
                  />

                  <span className="text-[10px] text-zinc-400">
                    {selectedProject.color || '#71717a'}
                  </span>
                </div>

              </div>

            </div>

          ) : (

            /* PROJECT LIST */
            <div>

              <div className="flex items-center justify-between mb-4">

                <p className="text-xs text-zinc-500">
                  Projects scheduled for this date
                </p>

                <span className="text-[10px] bg-zinc-100 text-zinc-600 rounded-full px-2.5 py-1">
                  {projects.length} Projects
                </span>

              </div>

              {projects.length > 0 ? (

                <div className="space-y-2">

                  {projects.map(project => (

                    <button
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="w-full text-left border border-zinc-200 rounded-lg p-4 hover:border-zinc-400 hover:bg-zinc-50 transition"
                    >

                      <div className="flex items-center gap-2 mb-2">

                        <span
                          className="w-2 h-2 rounded-full"
                          style={{
                            backgroundColor: project.color || '#71717a'
                          }}
                        />

                        <span className="text-[10px] text-zinc-400">
                          {project.company}
                        </span>

                      </div>

                      <div className="flex items-center justify-between gap-3">

                        <div className="min-w-0">

                          <p className="text-xs font-medium text-zinc-800 truncate">
                            {project.title}
                          </p>

                          <p className="text-[10px] text-zinc-400 mt-1 truncate">
                            {project.description || 'No description'}
                          </p>

                        </div>

                        <span className="text-[10px] text-zinc-500 shrink-0">
                          View Details →
                        </span>

                      </div>

                    </button>

                  ))}

                </div>

              ) : (

                <div className="border border-dashed border-zinc-200 rounded-lg py-12 text-center">

                  <Clock3
                    size={23}
                    className="text-zinc-300 mx-auto mb-3"
                  />

                  <p className="text-xs font-medium text-zinc-600">
                    No projects scheduled
                  </p>

                  <p className="text-[10px] text-zinc-400 mt-1">
                    This date currently has no assigned projects.
                  </p>

                </div>

              )}

            </div>

          )}

        </div>

        {/* FOOTER */}
        <div className="px-6 py-4 border-t border-zinc-100 flex justify-end">

          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-zinc-900 text-white rounded-lg text-xs font-medium hover:bg-zinc-800 transition"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  )
}
