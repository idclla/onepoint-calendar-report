
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday
} from 'date-fns'

import {
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

import { useDroppable } from '@dnd-kit/core'
import ProjectCard from './ProjectCard'

function CalendarCell({
  day,
  projects,
  onClickDate,
  onClickProject
}) {
  const dateKey = format(day, 'yyyy-MM-dd')

  const { setNodeRef, isOver } = useDroppable({
    id: dateKey
  })

  return (
    <div
      ref={setNodeRef}
      onClick={() => onClickDate(dateKey)}
      className={`min-h-[125px] border-b border-r border-zinc-100 p-1.5 cursor-pointer transition ${
        isOver
          ? 'bg-blue-50'
          : 'bg-white hover:bg-zinc-50'
      }`}
    >

      {/* DATE NUMBER */}
      <div className="flex justify-between items-center mb-2">

        <span
          className={`w-7 h-7 flex items-center justify-center rounded-full text-[11px] ${
            isToday(day)
              ? 'bg-zinc-900 text-white'
              : 'text-zinc-500'
          }`}
        >
          {format(day, 'd')}
        </span>

      </div>

      {/* PROJECTS */}
      <div className="space-y-1">

        {projects.map(project => (

          <div
            key={project.id}
            onClick={(e) => {
              e.stopPropagation()
              onClickProject(project)
            }}
          >
            <ProjectCard
              project={project}
              compact
            />
          </div>

        ))}

      </div>

    </div>
  )
}

export default function CalendarGrid({
  currentDate,
  setCurrentDate,
  projects,
  onClickDate,
  onClickProject
}) {

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)

  const calendarStart = startOfWeek(monthStart, {
    weekStartsOn: 0
  })

  const calendarEnd = endOfWeek(monthEnd, {
    weekStartsOn: 0
  })

  const days = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd
  })

  const weekdays = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat'
  ]

  return (

    <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">

      {/* CALENDAR HEADER */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">

        <div>

          <h2 className="text-lg font-medium text-zinc-900">
            {format(currentDate, 'MMMM yyyy')}
          </h2>

          <p className="text-[11px] text-zinc-400 mt-1">
            Monthly project schedule
          </p>

        </div>

        <div className="flex items-center gap-1">

          <button
            onClick={() =>
              setCurrentDate(subMonths(currentDate, 1))
            }
            className="w-8 h-8 border border-zinc-200 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-50"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3 h-8 border border-zinc-200 rounded-lg text-[11px] text-zinc-500 hover:bg-zinc-50"
          >
            Today
          </button>

          <button
            onClick={() =>
              setCurrentDate(addMonths(currentDate, 1))
            }
            className="w-8 h-8 border border-zinc-200 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-50"
          >
            <ChevronRight size={16} />
          </button>

        </div>

      </div>

      {/* WEEKDAYS */}
      <div className="grid grid-cols-7">

        {weekdays.map(day => (

          <div
            key={day}
            className="text-center text-[10px] uppercase tracking-wider text-zinc-400 font-medium py-3 border-b border-zinc-100"
          >
            {day}
          </div>

        ))}

      </div>

      {/* CALENDAR DATES */}
      <div className="grid grid-cols-7">

        {days.map(day => {

          const dateKey = format(day, 'yyyy-MM-dd')

          const dayProjects = projects.filter(
            project => project.date === dateKey
          )

          return (

            <div
              key={dateKey}
              className={
                !isSameMonth(day, currentDate)
                  ? 'opacity-40'
                  : ''
              }
            >

              <CalendarCell
                day={day}
                projects={dayProjects}
                onClickDate={onClickDate}
                onClickProject={onClickProject}
              />

            </div>

          )

        })}

      </div>

    </div>

  )
}
