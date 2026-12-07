import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateNotes from "./pages/CreateNotes";
import ViewNotes from "./pages/ViewNotes";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createNotes" element={<CreateNotes />} />
          <Route path="/viewNotes" element={<ViewNotes />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
