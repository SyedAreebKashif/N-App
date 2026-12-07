import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteNote, getNotes, updateNote } from "../api/notesApi";

const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
};

const ViewNotes = () => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [editingNote, setEditingNote] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editError, setEditError] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    let ignore = false;

    const loadNotes = async () => {
      try {
        const response = await getNotes();
        if (!ignore) {
          setNotes(response.data?.notes || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Unable to load notes. Please check your connection and try again.",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadNotes();
    return () => {
      ignore = true;
    };
  }, []);

  const handleRetry = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await getNotes();
      setNotes(response.data?.notes || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load notes. Please check your connection and try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!editingNote) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isUpdating) {
        setEditingNote(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editingNote, isUpdating]);

  const openEditModal = (note) => {
    setActionError("");
    setConfirmDeleteId(null);
    setEditingNote(note);
    setEditTitle(note.title);
    setEditDescription(note.description);
    setEditError("");
  };

  const closeEditModal = () => {
    if (isUpdating) return;
    setEditingNote(null);
    setEditError("");
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = editTitle.trim();
    const trimmedDescription = editDescription.trim();

    if (!trimmedTitle || !trimmedDescription) {
      setEditError("Both title and description are required.");
      return;
    }

    setIsUpdating(true);
    setEditError("");

    try {
      const response = await updateNote(editingNote._id, {
        title: trimmedTitle,
        description: trimmedDescription,
      });
      const updated = response.data?.note;
      if (updated) {
        setNotes((prev) =>
          prev.map((n) => (n._id === editingNote._id ? updated : n)),
        );
      }
      setEditingNote(null);
    } catch (err) {
      setEditError(
        err.response?.data?.message ||
          "Could not update note. Please try again.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setActionError("");

    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      setConfirmDeleteId(null);
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Could not delete note. Please try again.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              View Notes
            </h1>
            {!isLoading && !error && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-200/70 text-slate-700">
                {notes.length} {notes.length === 1 ? "note" : "notes"}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Browse, edit, or remove your saved notes.
          </p>
        </div>

        <Link
          to="/createNotes"
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium shadow-xs hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          + New Note
        </Link>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mb-6 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 flex items-center justify-between gap-3"
        >
          <span>{actionError}</span>
          <button
            type="button"
            onClick={() => setActionError("")}
            className="text-xs font-medium underline underline-offset-2 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white border border-slate-200 p-5 animate-pulse"
            >
              <div className="h-5 w-2/3 bg-slate-200 rounded" />
              <div className="mt-3 space-y-2">
                <div className="h-3.5 w-full bg-slate-100 rounded" />
                <div className="h-3.5 w-5/6 bg-slate-100 rounded" />
                <div className="h-3.5 w-1/2 bg-slate-100 rounded" />
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="h-3 w-20 bg-slate-100 rounded" />
                <div className="h-7 w-24 bg-slate-100 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-white border border-rose-200 p-8 text-center max-w-md mx-auto shadow-xs">
          <p className="text-sm font-medium text-rose-700">{error}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Try Again
          </button>
        </div>
      ) : notes.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white/70 p-10 sm:p-14 text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No notes yet
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Get started by creating your first note.
          </p>
          <Link
            to="/createNotes"
            className="mt-5 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium shadow-xs hover:bg-indigo-700 transition-colors"
          >
            Create Note
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {notes.map((note) => {
            const isConfirmingDelete = confirmDeleteId === note._id;
            const isDeleting = deletingId === note._id;

            return (
              <article
                key={note._id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-slate-300/80 transition-all"
              >
                <div>
                  <h2 className="text-base font-semibold text-slate-900 break-words">
                    {note.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed whitespace-pre-wrap break-words">
                    {note.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">
                    {formatDate(note.updatedAt || note.createdAt)}
                  </span>

                  {isConfirmingDelete ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(note._id)}
                        disabled={isDeleting}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-medium hover:bg-rose-700 disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {isDeleting ? "Deleting..." : "Confirm"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        disabled={isDeleting}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200 disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(note)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(note._id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editingNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={closeEditModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-note-heading"
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2
                id="edit-note-heading"
                className="text-lg font-semibold text-slate-900"
              >
                Edit Note
              </h2>
              <button
                type="button"
                onClick={closeEditModal}
                disabled={isUpdating}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close edit dialog"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="edit-note-title"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Title
                </label>
                <input
                  id="edit-note-title"
                  type="text"
                  value={editTitle}
                  onChange={(e) => {
                    setEditTitle(e.target.value);
                    if (editError) setEditError("");
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-note-description"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="edit-note-description"
                  rows={5}
                  value={editDescription}
                  onChange={(e) => {
                    setEditDescription(e.target.value);
                    if (editError) setEditError("");
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors resize-y"
                />
              </div>

              {editError && (
                <p
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-800"
                >
                  {editError}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isUpdating}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isUpdating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default ViewNotes;
