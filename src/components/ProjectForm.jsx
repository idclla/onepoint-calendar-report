
import { useState } from "react";

const initialForm = {
  title: "",
  company: "",
  cost: "",
  description: "",
  color: "#246BFD",
  fileName: "",
};

export default function ProjectForm({ onClose, onAdd }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.company.trim()) {
      return;
    }

    onAdd(form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >

        {/* HEADER */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Add New Project
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              Enter your project information below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xl text-gray-400 hover:text-gray-700"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* PROJECT TITLE */}
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-600">
              Project Title *
            </label>

            <input
              required
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter project title"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400"
            />
          </div>

          {/* COMPANY */}
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-600">
              Company *
            </label>

            <input
              required
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Enter company name"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400"
            />
          </div>

          {/* COST */}
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-600">
              Project Cost
            </label>

            <input
              name="cost"
              value={form.cost}
              onChange={handleChange}
              placeholder="e.g. ₱25,000"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400"
            />
          </div>

          {/* COLOR */}
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-600">
              Company / Project Color
            </label>

            <div className="flex items-center gap-3">
              <input
                type="color"
                name="color"
                value={form.color}
                onChange={handleChange}
                className="h-10 w-12 cursor-pointer rounded border-0 bg-transparent"
              />

              <span className="text-xs text-gray-400">
                {form.color}
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-600">
              Project Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              placeholder="Write a short project description..."
              className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400"
            />
          </div>

          {/* ATTACHMENT */}
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-600">
              Project Attachment
            </label>

            <input
              type="file"
              onChange={(event) => {
                const file = event.target.files?.[0];

                setForm((prev) => ({
                  ...prev,
                  fileName: file ? file.name : "",
                }));
              }}
              className="w-full rounded-lg border border-gray-200 p-3 text-xs text-gray-500 file:mr-3 file:rounded-md file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-xs file:font-medium file:text-blue-600"
            />

            {form.fileName && (
              <p className="mt-2 text-xs text-gray-400">
                Selected: {form.fileName}
              </p>
            )}
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#246BFD] px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Save Project
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
