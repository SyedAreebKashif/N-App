import { Link } from "react-router-dom";

const features = [
  {
    title: "Create Notes",
    description:
      "Capture titles and detailed descriptions cleanly in seconds.",
  },
  {
    title: "View & Update",
    description:
      "Browse all saved notes in one place and edit them anytime.",
  },
  {
    title: "Delete Easily",
    description:
      "Remove notes you no longer need with safe confirmation.",
  },
];

const Home = () => {
  return (
    <section className="py-6 sm:py-12">
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200">
          Simple Note Workspace
        </span>
        <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
          Keep your notes organized, simply.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          A clean, distraction-free application where you can create, read,
          update, and delete your notes effortlessly.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/createNotes"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium shadow-xs hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            Create a Note
          </Link>
          <Link
            to="/viewNotes"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white text-slate-700 text-sm font-medium border border-slate-200 shadow-xs hover:bg-slate-50 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            View Notes
          </Link>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {features.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs"
          >
            <h2 className="text-base font-semibold text-slate-900">
              {item.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
