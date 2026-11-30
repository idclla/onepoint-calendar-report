
export default function ProjectQueue({
  projects,
  onDragStart,
  onSelect,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#202939]">
            Project Queue
          </h2>
          <p className="mt-1 text-xs text-gray-400">
            Unscheduled projects
          </p>
        </div>

        <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-blue-50 px-2 text-xs font-semibold text-blue-600">
          {projects.length}
        </span>
      </div>

      <div className="mb-4 rounded-lg bg-gray-50 p-3">
        <p className="text-xs leading-5 text-gray-500">
          Drag a project and drop it onto your preferred calendar date.
        </p>
      </div>

      <div className="space-y-3">

        {projects.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-200 px-3 py-10 text-center">
            <div className="mb-2 text-2xl text-gray-300">
              +
            </div>

            <p className="text-sm font-medium text-gray-500">
              No projects yet
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Click Add Project to get started.
            </p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              draggable
              onDragStart={(event) =>
                onDragStart(event, project.id)
              }
              onClick={() => onSelect(project)}
              className="group cursor-grab rounded-lg border border-gray-200 p-3 transition hover:border-blue-300 hover:shadow-sm active:cursor-grabbing"
            >

              <div className="mb-2 flex items-start gap-2">
                <div
                  className="mt-1 h-3 w-1 shrink-0 rounded-full"
                  style={{
                    backgroundColor: project.color,
                  }}
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium text-gray-700">
                    {project.title}
                  </h3>

                  <p className="mt-1 truncate text-xs text-gray-400">
                    {project.company}
                  </p>
                </div>

                <span className="text-gray-300 transition group-hover:text-blue-500">
                  ⠿
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs text-gray-400">
                  {project.cost || "No cost specified"}
                </span>

                <span className="shrink-0 rounded bg-gray-50 px-2 py-1 text-[10px] text-gray-400">
                  Unscheduled
                </span>
              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}
