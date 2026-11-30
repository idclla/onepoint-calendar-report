
import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CalendarDays,
  Building2,
  DollarSign,
  FileText,
  X,
  GripVertical,
  FolderOpen,
  UploadCloud,
  Search,
  Trash2,
  Paperclip,
} from "lucide-react";

const STORAGE_KEY = "onepoint-calendar-projects";

const companyColors = [
  "#64748b",
  "#0ea5e9",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [currentTime, setCurrentTime] = useState(new Date());

  const [projects, setProjects] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    company: "",
    cost: "",
    description: "",
    color: companyColors[0],
    attachment: "",
  });

  // REAL-TIME CLOCK
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // SAVE PROJECTS
 useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));

  window.dispatchEvent(
    new Event('onepoint-projects-updated')
  );
}, [projects]);

  // CALENDAR SETTINGS
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = Array.from({ length: 42 }, (_, index) => {
    const day = index - firstDay + 1;
    return day > 0 && day <= daysInMonth ? day : null;
  });

  const dateKey = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const today = new Date();

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const getProjectsForDate = (day) =>
    projects.filter((project) => project.date === dateKey(day));

  const queuedProjects = projects.filter((project) => !project.date);

  const filteredProjects = queuedProjects.filter((project) =>
    `${project.title} ${project.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // MONTH NAVIGATION
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // FORM HANDLING
  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addProject = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.company.trim()) return;

    const newProject = {
      id: Date.now(),
      ...form,
      cost: Number(form.cost) || 0,
      date: "",
    };

    setProjects((prev) => [...prev, newProject]);

    setForm({
      title: "",
      company: "",
      cost: "",
      description: "",
      color: companyColors[0],
      attachment: "",
    });

    setShowForm(false);
  };

  const closeForm = () => {
    setShowForm(false);
  };

  // DRAG AND DROP
  const handleDrop = (e, day) => {
    e.preventDefault();

    const projectId = Number(
      e.dataTransfer.getData("projectId")
    );

    if (!projectId) return;

    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, date: dateKey(day) }
          : project
      )
    );
  };

  // PROJECT ACTIONS
  const removeProject = (id) => {
    setProjects((prev) =>
      prev.filter((project) => project.id !== id)
    );

    setSelectedProject(null);
  };

  const unscheduleProject = (id) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === id
          ? { ...project, date: "" }
          : project
      )
    );

    setSelectedProject(null);
  };

  // PHILIPPINES TIME
const phTime = currentTime.toLocaleTimeString("en-US", {
  timeZone: "Asia/Manila",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const phDate = currentTime.toLocaleDateString("en-US", {
  timeZone: "Asia/Manila",
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

// SYDNEY, AUSTRALIA TIME
const sydneyTime = currentTime.toLocaleTimeString("en-US", {
  timeZone: "Australia/Sydney",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const sydneyDate = currentTime.toLocaleDateString("en-US", {
  timeZone: "Australia/Sydney",
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

  const formatDate = currentTime.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="h-full min-h-0 flex flex-col bg-[#f8f9fb] p-4 overflow-hidden">

      {/* ================= HEADER ================= */}

<header className="flex flex-wrap items-center justify-between gap-4 mb-4 shrink-0">

  {/* PAGE TITLE */}
  <div>
    <h1 className="text-xl font-semibold text-gray-900">
      Calendar
    </h1>

    <p className="text-xs text-gray-500 mt-1">
      Manage and organize your monthly projects.
    </p>
  </div>

  {/* CLOCKS AND ADD PROJECT BUTTON */}
  <div className="flex items-center gap-3 ml-auto">

    {/* PHILIPPINES AND SYDNEY CLOCKS */}
    <div className="hidden lg:flex items-center gap-2">

      {/* PHILIPPINES */}
      <div className="flex items-center gap-3 border border-gray-200 bg-white rounded-lg px-3 py-2">
        <Clock size={17} className="text-gray-400" />

        <div>
          <p className="text-[10px] font-medium text-gray-500">
            BACOLOD, PHILIPPINES
          </p>

          <p className="text-sm font-semibold text-gray-800 tabular-nums">
            {phTime}
          </p>

          <p className="text-[10px] text-gray-400">
            {phDate}
          </p>
        </div>

        <span className="text-[9px] font-medium text-gray-400 self-start">
          PHT
        </span>
      </div>

      {/* SYDNEY */}
      <div className="flex items-center gap-3 border border-gray-200 bg-white rounded-lg px-3 py-2">
        <Clock size={17} className="text-gray-400" />

        <div>
          <p className="text-[10px] font-medium text-gray-500">
            SYDNEY, AUSTRALIA
          </p>

          <p className="text-sm font-semibold text-gray-800 tabular-nums">
            {sydneyTime}
          </p>

          <p className="text-[10px] text-gray-400">
            {sydneyDate}
          </p>
        </div>

        <span className="text-[9px] font-medium text-gray-400 self-start">
          SYD
        </span>
      </div>

    </div>

    {/* ADD PROJECT BUTTON */}
    <button
      type="button"
      onClick={() => setShowForm(true)}
      className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg text-sm hover:bg-gray-700 transition shrink-0"
    >
      <Plus size={16} />
      Add Project
    </button>

  </div>

</header>

      {/* ================= MAIN CONTENT ================= */}

      <div className="flex-1 min-h-0 grid grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)] gap-4 overflow-hidden">

        {/* ================= PROJECT QUEUE ================= */}

        <aside className="min-h-0 bg-white border border-gray-200 rounded-xl flex flex-col overflow-hidden">

          <div className="p-4 border-b border-gray-100 shrink-0">

            <div className="flex justify-between items-center mb-3">

              <div>
                <h2 className="text-sm font-semibold text-gray-800">
                  Project Queue
                </h2>

                <p className="text-[11px] text-gray-400 mt-1">
                  Drag projects onto a date
                </p>
              </div>

              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                {queuedProjects.length}
              </span>

            </div>

            <div className="relative">

              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg outline-none focus:border-gray-400"
              />

            </div>

          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-2">

            {filteredProjects.length === 0 ? (

              <div className="h-full flex flex-col items-center justify-center text-center px-3">

                <FolderOpen
                  size={28}
                  className="text-gray-300 mb-3"
                />

                <p className="text-xs font-medium text-gray-500">
                  No queued projects
                </p>

                <p className="text-[10px] text-gray-400 mt-1">
                  Add a project to get started.
                </p>

              </div>

            ) : (

              filteredProjects.map((project) => (

                <div
                  key={project.id}
                  draggable
                  onDragStart={(e) =>
                    e.dataTransfer.setData(
                      "projectId",
                      project.id
                    )
                  }
                  onClick={() => setSelectedProject(project)}
                  className="group border border-gray-200 rounded-lg p-3 cursor-grab hover:border-gray-400 hover:shadow-sm transition active:cursor-grabbing"
                >

                  <div className="flex gap-2">

                    <GripVertical
                      size={15}
                      className="text-gray-300 shrink-0 mt-0.5"
                    />

                    <div className="min-w-0 flex-1">

                      <div className="flex items-start gap-2">

                        <span
                          className="w-2 h-2 rounded-full mt-1 shrink-0"
                          style={{
                            backgroundColor: project.color,
                          }}
                        />

                        <p className="text-xs font-semibold text-gray-800 truncate">
                          {project.title}
                        </p>

                      </div>

                      <p className="text-[11px] text-gray-400 mt-1 ml-4 truncate">
                        {project.company}
                      </p>

                      <p className="text-[11px] text-gray-500 mt-2 ml-4">
                        ₱{Number(project.cost).toLocaleString()}
                      </p>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>

          <div className="p-3 border-t border-gray-100 shrink-0">

            <p className="text-[10px] text-gray-400 text-center">
              Drag and drop to schedule projects
            </p>

          </div>

        </aside>

        {/* ================= CALENDAR ================= */}

        <main className="min-w-0 min-h-0 bg-white border border-gray-200 rounded-xl flex flex-col overflow-hidden">

          {/* CALENDAR HEADER */}

          <div className="flex items-center justify-between p-4 border-b border-gray-100 shrink-0">

            <div className="flex items-center gap-3">

              <h2 className="text-base font-semibold text-gray-800">
                {monthName}
              </h2>

              <button
                onClick={goToToday}
                className="text-[11px] border border-gray-200 rounded-md px-2.5 py-1.5 text-gray-500 hover:bg-gray-50"
              >
                Today
              </button>

            </div>

            <div className="flex items-center gap-1">

              <button
                onClick={previousMonth}
                className="p-2 rounded-lg hover:bg-gray-100"
                aria-label="Previous month"
              >
                <ChevronLeft size={17} />
              </button>

              <button
                onClick={nextMonth}
                className="p-2 rounded-lg hover:bg-gray-100"
                aria-label="Next month"
              >
                <ChevronRight size={17} />
              </button>

            </div>

          </div>

          {/* WEEKDAYS */}

          <div className="grid grid-cols-7 border-b border-gray-100 shrink-0">

            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (day) => (

                <div
                  key={day}
                  className="py-3 text-center text-[11px] font-medium text-gray-400"
                >
                  {day}
                </div>

              )
            )}

          </div>

          {/* CALENDAR GRID */}

          <div className="flex-1 min-h-0 grid grid-cols-7 grid-rows-6">

            {days.map((day, index) => {

              const dayProjects = day
                ? getProjectsForDate(day)
                : [];

              return (

                <div
                  key={index}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => day && handleDrop(e, day)}
                  onClick={() => {
                    if (day) setSelectedDate(dateKey(day));
                  }}
                  className={`min-w-0 min-h-0 border-r border-b border-gray-100 p-1.5 flex flex-col transition
                    ${day ? "hover:bg-gray-50" : "bg-gray-50/50"}
                    ${
                      selectedDate === dateKey(day) && day
                        ? "bg-blue-50/50"
                        : ""
                    }
                  `}
                >

                  {day && (

                    <>

                      <div className="flex justify-between items-center mb-1">

                        <span
                          className={`w-6 h-6 flex items-center justify-center rounded-full text-[11px]
                            ${
                              isToday(day)
                                ? "bg-gray-900 text-white font-semibold"
                                : "text-gray-500"
                            }
                          `}
                        >
                          {day}
                        </span>

                        {dayProjects.length > 0 && (
                          <span className="text-[9px] text-gray-400">
                            {dayProjects.length}
                          </span>
                        )}

                      </div>

                      <div className="flex-1 min-h-0 overflow-y-auto space-y-1">

                        {dayProjects.map((project) => (

                          <button
                            key={project.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            className="w-full text-left rounded px-1.5 py-1 text-[9px] leading-tight truncate border-l-2 hover:opacity-75"
                            style={{
                              backgroundColor: `${project.color}15`,
                              borderColor: project.color,
                              color: "#374151",
                            }}
                            title={project.title}
                          >
                            {project.title}
                          </button>

                        ))}

                      </div>

                    </>

                  )}

                </div>

              );
            })}

          </div>

          {/* CALENDAR FOOTER */}

          <div className="border-t border-gray-100 px-4 py-2 flex justify-between items-center shrink-0">

            <p className="text-[10px] text-gray-400">
              {projects.filter((p) => p.date).length} scheduled projects
            </p>

            <p className="text-[10px] text-gray-400">
              {queuedProjects.length} in queue
            </p>

          </div>

        </main>

      </div>

      {/* ================================================= */}
      {/* ADD PROJECT MODAL - REDESIGNED */}
      {/* ================================================= */}

      {showForm && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/40 backdrop-blur-[3px] p-4"
          onClick={closeForm}
        >

          <div
            className="w-full max-w-[620px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="px-7 pt-6 pb-5 border-b border-gray-100 shrink-0">

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
                    <Plus size={21} className="text-gray-700" />
                  </div>

                  <div>
                    <h2 className="text-[17px] font-semibold text-gray-900">
                      Add New Project
                    </h2>

                    <p className="text-xs text-gray-400 mt-1">
                      Create and organize a new project.
                    </p>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-800 hover:bg-gray-100 transition"
                >
                  <X size={19} />
                </button>

              </div>

              <div className="flex items-center gap-2 mt-5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />

                <p className="text-[10px] text-gray-400">
                  New project will be added to your Project Queue.
                </p>
              </div>

            </div>

            {/* FORM */}

            <form
              onSubmit={addProject}
              className="flex-1 min-h-0 flex flex-col overflow-hidden"
            >

              <div className="flex-1 min-h-0 overflow-y-auto px-7 py-6 space-y-6">

                {/* SECTION 01 */}

                <section>

                  <div className="mb-4">
                    <h3 className="text-xs font-semibold text-gray-800">
                      Project Information
                    </h3>

                    <p className="text-[10px] text-gray-400 mt-1">
                      Basic details about the project.
                    </p>
                  </div>

                  <div className="space-y-4">

                    {/* TITLE */}

                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-2">
                        Project Title <span className="text-red-400">*</span>
                      </label>

                      <input
                        required
                        name="title"
                        value={form.title}
                        onChange={handleInput}
                        placeholder="e.g. Website Redesign"
                        className="w-full h-11 px-3.5 text-xs text-gray-800 placeholder:text-gray-300 bg-white border border-gray-200 rounded-lg outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                      />
                    </div>

                    {/* COMPANY AND COST */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      <div>
                        <label className="block text-[11px] font-medium text-gray-600 mb-2">
                          Company <span className="text-red-400">*</span>
                        </label>

                        <div className="relative">

                          <Building2
                            size={15}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                          />

                          <input
                            required
                            name="company"
                            value={form.company}
                            onChange={handleInput}
                            placeholder="Company name"
                            className="w-full h-11 pl-9 pr-3 text-xs text-gray-800 placeholder:text-gray-300 border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                          />

                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-gray-600 mb-2">
                          Project Cost
                        </label>

                        <div className="relative">

                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                            ₱
                          </span>

                          <input
                            type="number"
                            min="0"
                            name="cost"
                            value={form.cost}
                            onChange={handleInput}
                            placeholder="0.00"
                            className="w-full h-11 pl-8 pr-3 text-xs text-gray-800 placeholder:text-gray-300 border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                          />

                        </div>
                      </div>

                    </div>

                    {/* DESCRIPTION */}

                    <div>

                      <div className="flex justify-between items-center mb-2">

                        <label className="text-[11px] font-medium text-gray-600">
                          Project Description
                        </label>

                        <span className="text-[10px] text-gray-300">
                          Optional
                        </span>

                      </div>

                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleInput}
                        placeholder="Write a short description about this project..."
                        rows={3}
                        className="w-full px-3.5 py-3 text-xs text-gray-800 placeholder:text-gray-300 border border-gray-200 rounded-lg resize-none outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
                      />

                    </div>

                  </div>

                </section>

                <div className="border-t border-gray-100" />

                {/* SECTION 02 */}

                <section>

                  <div className="mb-4">
                    <h3 className="text-xs font-semibold text-gray-800">
                      Project Appearance
                    </h3>

                    <p className="text-[10px] text-gray-400 mt-1">
                      Choose a color to identify this company's projects.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">

                    <div>
                      <p className="text-[11px] font-medium text-gray-600">
                        Company Color
                      </p>

                      <p className="text-[10px] text-gray-400 mt-1">
                        Used as an indicator on your calendar.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">

                      {companyColors.map((color) => (

                        <button
                          key={color}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              color,
                            }))
                          }
                          className={`w-6 h-6 rounded-full transition-all ${
                            form.color === color
                              ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                              : "hover:scale-110"
                          }`}
                          style={{ backgroundColor: color }}
                          title={color}
                          aria-label={`Select color ${color}`}
                        />

                      ))}

                    </div>

                  </div>

                  {/* LIVE PREVIEW */}

                  <div className="mt-4 p-3 rounded-lg border border-gray-100 bg-gray-50 flex items-center gap-3">

                    <div
                      className="w-1 h-9 rounded-full"
                      style={{ backgroundColor: form.color }}
                    />

                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-gray-700 truncate">
                        {form.title || "Project Title"}
                      </p>

                      <p className="text-[10px] text-gray-400">
                        {form.company || "Company Name"}
                      </p>
                    </div>

                    <span className="ml-auto text-[9px] text-gray-400">
                      Preview
                    </span>

                  </div>

                </section>

                <div className="border-t border-gray-100" />

                {/* SECTION 03 */}

                <section>

                  <div className="mb-4">
                    <h3 className="text-xs font-semibold text-gray-800">
                      Project Attachment
                    </h3>

                    <p className="text-[10px] text-gray-400 mt-1">
                      Attach supporting documents or project files.
                    </p>
                  </div>

                  <label className="group flex flex-col items-center justify-center border border-dashed border-gray-300 rounded-xl py-6 px-4 cursor-pointer hover:border-gray-500 hover:bg-gray-50 transition">

                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-white transition">
                      <UploadCloud
                        size={19}
                        className="text-gray-500"
                      />
                    </div>

                    <p className="text-xs font-medium text-gray-700">
                      Click to upload a file
                    </p>

                    <p className="text-[10px] text-gray-400 mt-1">
                      PDF, DOCX, XLSX, PNG or JPG
                    </p>

                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                      onChange={(e) => {
                        const file = e.target.files?.[0];

                        setForm((prev) => ({
                          ...prev,
                          attachment: file?.name || "",
                        }));
                      }}
                    />

                  </label>

                  {form.attachment && (

                    <div className="flex items-center justify-between mt-3 px-3 py-2.5 rounded-lg border border-gray-100 bg-gray-50">

                      <div className="flex items-center gap-2 min-w-0">

                        <Paperclip
                          size={15}
                          className="text-gray-400 shrink-0"
                        />

                        <span className="text-[11px] text-gray-600 truncate">
                          {form.attachment}
                        </span>

                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({
                            ...prev,
                            attachment: "",
                          }));
                        }}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <X size={15} />
                      </button>

                    </div>

                  )}

                </section>

              </div>

              {/* FIXED MODAL FOOTER */}

              <div className="shrink-0 bg-white border-t border-gray-100 px-7 py-4 flex flex-wrap items-center justify-between gap-3">

                <p className="text-[10px] text-gray-400">
                  <span className="text-red-400">*</span> Required fields
                </p>

                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    onClick={closeForm}
                    className="px-4 py-2.5 text-xs font-medium text-gray-500 rounded-lg hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 transition shadow-sm"
                  >
                    <Plus size={14} />
                    Add Project
                  </button>

                </div>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* ================= PROJECT DETAILS MODAL ================= */}

      {selectedProject && (

        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-md rounded-xl shadow-xl overflow-hidden">

            <div
              className="h-1.5"
              style={{ backgroundColor: selectedProject.color }}
            />

            <div className="p-5">

              <div className="flex justify-between items-start">

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-medium">
                    Project Details
                  </p>

                  <h2 className="text-lg font-semibold text-gray-900 mt-2">
                    {selectedProject.title}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X size={18} />
                </button>

              </div>

              <div className="mt-5 space-y-4">

                <div className="flex items-center gap-3">
                  <Building2 size={17} className="text-gray-400" />

                  <div>
                    <p className="text-[10px] text-gray-400">Company</p>
                    <p className="text-sm text-gray-800">
                      {selectedProject.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <DollarSign size={17} className="text-gray-400" />

                  <div>
                    <p className="text-[10px] text-gray-400">Project Cost</p>
                    <p className="text-sm text-gray-800">
                      ₱{Number(selectedProject.cost).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays size={17} className="text-gray-400" />

                  <div>
                    <p className="text-[10px] text-gray-400">Scheduled Date</p>
                    <p className="text-sm text-gray-800">
                      {selectedProject.date
                        ? new Date(
                            `${selectedProject.date}T00:00:00`
                          ).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "Not scheduled"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText size={17} className="text-gray-400 mt-1" />

                  <div>
                    <p className="text-[10px] text-gray-400">Description</p>

                    <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">
                      {selectedProject.description || "No description provided."}
                    </p>
                  </div>
                </div>

                {selectedProject.attachment && (
                  <div className="flex items-center gap-3">
                    <Paperclip size={17} className="text-gray-400" />

                    <div>
                      <p className="text-[10px] text-gray-400">Attachment</p>

                      <p className="text-sm text-gray-800">
                        {selectedProject.attachment}
                      </p>
                    </div>
                  </div>
                )}

              </div>

              <div className="flex flex-wrap justify-between gap-2 mt-7 pt-4 border-t border-gray-100">

                <button
                  onClick={() => removeProject(selectedProject.id)}
                  className="flex items-center gap-2 text-xs text-red-500 hover:text-red-700"
                >
                  <Trash2 size={14} />
                  Delete
                </button>

                <div className="flex gap-2">

                  {selectedProject.date && (
                    <button
                      onClick={() =>
                        unscheduleProject(selectedProject.id)
                      }
                      className="px-3 py-2 text-xs border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      Move to Queue
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 text-xs text-white bg-gray-900 rounded-lg"
                  >
                    Close
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
