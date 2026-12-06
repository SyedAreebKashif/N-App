import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import CreateNotes from "./pages/CreateNotes";
import ViewNotes from "./pages/ViewNotes";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/createNotes" element={<CreateNotes />} />
        <Route path="/viewNotes" element={<ViewNotes />} />
      </Routes>
    </div>
  );
};

export default App;
