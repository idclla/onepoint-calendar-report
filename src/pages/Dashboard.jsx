
import { useState, useEffect, useCallback } from 'react'
import {
  FolderKanban,
  CalendarDays,
  Clock,
  Wallet,
  ArrowUpRight,
  Building2,
  CalendarCheck,
} from 'lucide-react'

const STORAGE_KEY = 'onepoint-calendar-projects'

const getProjects = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved !== null) {
      return JSON.parse(saved)
    }

    // Support projects saved using the previous Dashboard key
    const oldData = JSON.parse(
      localStorage.getItem('calendar_projects') || '[]'
    )

    if (oldData.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(oldData))
    }

    return oldData
  } catch {
    return []
  }
}

const getLocalDateKey = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const formatProjectDate = (dateString) => {
  if (!dateString) return 'Not scheduled'

  const date = new Date(`${dateString}T00:00:00`)

  if (Number.isNaN(date.getTime())) return dateString

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Dashboard() {
  const [projects, setProjects] = useState(getProjects)
  const [currentDate, setCurrentDate] = useState(new Date())

  // REFRESH PROJECT DATA
  const refreshProjects = useCallback(() => {
    setProjects(getProjects())
    setCurrentDate(new Date())
  }, [])

  useEffect(() => {
    window.addEventListener('storage', refreshProjects)
    window.addEventListener('focus', refreshProjects)
    window.addEventListener('onepoint-projects-updated', refreshProjects)

    return () => {
      window.removeEventListener('storage', refreshProjects)
      window.removeEventListener('focus', refreshProjects)
      window.removeEventListener('onepoint-projects-updated', refreshProjects)
    }
  }, [refreshProjects])

  // DATE FILTERS
  const todayKey = getLocalDateKey(currentDate)

  const currentMonthKey = `${currentDate.getFullYear()}-${String(
    currentDate.getMonth() + 1
  ).padStart(2, '0')}`

  const todayProjects = projects.filter(
    (project) => project.date === todayKey
  )

  const monthProjects = projects.filter(
    (project) =>
      project.date &&
      project.date.startsWith(currentMonthKey)
  )

  const scheduledProjects = projects.filter(
    (project) => project.date
  )

  const queuedProjects = projects.filter(
    (project) => !project.date
  )

  const totalCost = projects.reduce(
    (total, project) => total + (Number(project.cost) || 0),
    0
  )

  const todayCost = todayProjects.reduce(
    (total, project) => total + (Number(project.cost) || 0),
    0
  )

  const monthCost = monthProjects.reduce(
    (total, project) => total + (Number(project.cost) || 0),
    0
  )

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      icon: FolderKanban,
    },
    {
      title: 'Scheduled Projects',
      value: scheduledProjects.length,
      icon: CalendarDays,
    },
    {
      title: 'Unscheduled Projects',
      value: queuedProjects.length,
      icon: Clock,
    },
    {
      title: 'Total Project Cost',
      value: `₱${totalCost.toLocaleString()}`,
      icon: Wallet,
    },
  ]

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  // PROJECT LIST ITEM
  const ProjectItem = ({ project }) => (
    <div className="flex items-center justify-between gap-3 py-3 border-b border-zinc-100 last:border-0">

      <div className="flex items-center gap-3 min-w-0">

        <div
          className="w-1 h-10 rounded-full shrink-0"
          style={{
            backgroundColor: project.color || '#71717a',
          }}
        />

        <div className="min-w-0">
          <p className="text-xs font-medium text-zinc-800 truncate">
            {project.title}
          </p>

          <p className="text-[10px] text-zinc-400 mt-1 truncate">
            {project.company}
          </p>
        </div>

      </div>

      <div className="text-right shrink-0">
        <p className="text-[10px] text-zinc-500">
          {formatProjectDate(project.date)}
        </p>

        <p className="text-[10px] text-zinc-400 mt-1">
          ₱{Number(project.cost || 0).toLocaleString()}
        </p>
      </div>

    </div>
  )

  // EMPTY STATE
  const EmptyState = ({ message, description }) => (
    <div className="py-10 flex flex-col items-center text-center">
      <CalendarDays
        size={25}
        className="text-zinc-300 mb-3"
      />

      <p className="text-xs font-medium text-zinc-500">
        {message}
      </p>

      <p className="text-[10px] text-zinc-400 mt-1">
        {description}
      </p>
    </div>
  )

  return (
    <div className="p-6 xl:p-8">

      {/* HEADER */}
      <div className="mb-8">

        <p className="text-xs text-zinc-400 mb-2">
          WORKSPACE / DASHBOARD
        </p>

        <h1 className="text-2xl font-semibold text-zinc-900">
          Dashboard
        </h1>

        <p className="text-sm text-zinc-500 mt-1">
          Overview of your projects and calendar reports.
        </p>

      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="bg-white border border-zinc-200 rounded-xl p-5"
            >

              <div className="flex items-center justify-between mb-5">
                <p className="text-xs text-zinc-500">
                  {stat.title}
                </p>

                <Icon size={17} className="text-zinc-400" />
              </div>

              <h2 className="text-2xl font-semibold text-zinc-900">
                {stat.value}
              </h2>

              <p className="text-[10px] text-zinc-400 mt-2">
                Current project overview
              </p>

            </div>
          )
        })}

      </div>

      {/* TODAY AND MONTH */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">

        {/* TODAY */}
        <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">

          <div className="p-5 border-b border-zinc-100 flex items-center justify-between">

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-zinc-900">
                  Today
                </h2>

                <span className="text-[9px] px-2 py-1 rounded-md bg-zinc-100 text-zinc-500">
                  {todayProjects.length} Projects
                </span>
              </div>

              <p className="text-[10px] text-zinc-400 mt-1">
                {currentDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>

            <CalendarCheck size={18} className="text-zinc-400" />

          </div>

          <div className="px-5 py-2">

            {todayProjects.length > 0 ? (
              todayProjects.map((project) => (
                <ProjectItem key={project.id} project={project} />
              ))
            ) : (
              <EmptyState
                message="No projects scheduled today"
                description="Projects assigned to today's date will appear here."
              />
            )}

          </div>

          <div className="px-5 py-3 border-t border-zinc-100 flex justify-between items-center">
            <span className="text-[10px] text-zinc-400">
              Today's project cost
            </span>

            <span className="text-xs font-semibold text-zinc-800">
              ₱{todayCost.toLocaleString()}
            </span>
          </div>

        </div>

        {/* THIS MONTH */}
        <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">

          <div className="p-5 border-b border-zinc-100 flex items-center justify-between">

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-zinc-900">
                  This Month
                </h2>

                <span className="text-[9px] px-2 py-1 rounded-md bg-zinc-100 text-zinc-500">
                  {monthProjects.length} Projects
                </span>
              </div>

              <p className="text-[10px] text-zinc-400 mt-1">
                {monthName} project overview
              </p>
            </div>

            <CalendarDays size={18} className="text-zinc-400" />

          </div>

          <div className="px-5 py-2 max-h-[300px] overflow-y-auto">

            {monthProjects.length > 0 ? (
              monthProjects
                .slice()
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((project) => (
                  <ProjectItem key={project.id} project={project} />
                ))
            ) : (
              <EmptyState
                message="No projects this month"
                description="Your scheduled monthly projects will appear here."
              />
            )}

          </div>

          <div className="px-5 py-3 border-t border-zinc-100 flex justify-between items-center">
            <span className="text-[10px] text-zinc-400">
              Monthly project cost
            </span>

            <span className="text-xs font-semibold text-zinc-800">
              ₱{monthCost.toLocaleString()}
            </span>
          </div>

        </div>

      </div>

      {/* RECENT PROJECTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">

        <div className="bg-white border border-zinc-200 rounded-xl">

          <div className="flex items-center justify-between p-5 border-b border-zinc-100">

            <div>
              <h2 className="text-sm font-medium">
                Recent Projects
              </h2>

              <p className="text-[10px] text-zinc-400 mt-1">
                Your latest added projects
              </p>
            </div>

            <FolderKanban size={17} className="text-zinc-400" />

          </div>

          <div className="p-5">

            {projects.length > 0 ? (
              <div className="space-y-1">
                {projects.slice(-5).reverse().map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between gap-3 py-2"
                  >

                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-2 h-9 rounded-full shrink-0"
                        style={{
                          backgroundColor: project.color || '#71717a',
                        }}
                      />

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-zinc-800 truncate">
                          {project.title}
                        </p>

                        <p className="text-[10px] text-zinc-400 mt-1 truncate">
                          {project.company}
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] text-zinc-400 shrink-0">
                      {project.date ? 'Scheduled' : 'In Queue'}
                    </span>

                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                message="No projects available yet"
                description="Your projects will appear here."
              />
            )}

          </div>

        </div>

        {/* PROJECT REPORTS */}
        <div className="bg-white border border-zinc-200 rounded-xl">

          <div className="p-5 border-b border-zinc-100">
            <h2 className="text-sm font-medium">
              Project Reports
            </h2>

            <p className="text-[10px] text-zinc-400 mt-1">
              Reporting and analytics overview
            </p>
          </div>

          <div className="p-5">

            <div className="border border-dashed border-zinc-200 rounded-lg min-h-[230px] flex flex-col items-center justify-center text-center p-5">

              <ArrowUpRight
                size={24}
                className="text-zinc-300 mb-3"
              />

              <p className="text-xs font-medium text-zinc-600">
                Reports coming soon
              </p>

              <p className="text-[10px] text-zinc-400 mt-2 max-w-[220px] leading-5">
                Charts, company performance, monthly costs, and project analytics will be displayed here.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}
