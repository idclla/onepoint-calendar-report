
import { useDraggable } from '@dnd-kit/core'
import { GripVertical } from 'lucide-react'

export default function ProjectCard({ project, compact = false }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: project.id,
    })

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.4 : 1,
    touchAction: 'none',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing"
    >
      <div
        className={`border border-zinc-200 rounded-md bg-white hover:border-zinc-400 transition ${
          compact ? 'p-1.5' : 'p-3'
        }`}
        style={{
          borderLeft: `3px solid ${project.color || '#71717a'}`,
        }}
      >
        <div className="flex items-start justify-between gap-1">
          <p className={`font-medium text-zinc-800 truncate ${
            compact ? 'text-[10px]' : 'text-xs'
          }`}>
            {project.title}
          </p>

          {!compact && (
            <GripVertical size={13} className="text-zinc-300 shrink-0" />
          )}
        </div>

        <p className={`text-zinc-400 truncate ${
          compact ? 'text-[9px]' : 'text-[11px] mt-1'
        }`}>
          {project.company}
        </p>

        {!compact && project.cost && (
          <p className="text-[10px] text-zinc-500 mt-2">
            ₱{Number(project.cost).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  )
}
