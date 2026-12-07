import { useState } from "react";
import { Link } from "react-router-dom";
import { createNote } from "../api/notesApi";

const CreateNotes = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      setStatus({
        type: "error",
        text: "Please enter both a title and a description.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await createNote({
        title: trimmedTitle,
        description: trimmedDescription,
      });
      setStatus({
        type: "success",
        text: response.data?.message || "Note created successfully",
      });
      setTitle("");
      setDescription("");
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.response?.data?.message ||
          "Could not create note. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="max-w-xl mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Create a Note
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add a title and description to save a new note.
          </p>
        </div>
        <Link
          to="/viewNotes"
          className="shrink-0 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          View Notes &rarr;
        </Link>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs">
        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label
              htmlFor="note-title"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Title
            </label>
            <input
              id="note-title"
              type="text"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (status) setStatus(null);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="note-description"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Description
            </label>
            <textarea
              id="note-description"
              rows={5}
              placeholder="Write your note description..."
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (status) setStatus(null);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors resize-y"
            />
          </div>

          {status && (
            <div
              role="alert"
              className={`rounded-xl px-4 py-3 text-sm flex items-center justify-between gap-3 ${
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-rose-50 text-rose-800 border border-rose-200"
              }`}
            >
              <span>{status.text}</span>
              {status.type === "success" && (
                <Link
                  to="/viewNotes"
                  className="shrink-0 font-medium underline underline-offset-2 hover:opacity-80"
                >
                  View Notes
                </Link>
              )}
            </div>
          )}

          <div className="pt-1 flex items-center justify-end gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium shadow-xs hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isSubmitting ? "Submitting..." : "Submit Note"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreateNotes;
