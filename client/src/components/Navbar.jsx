import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <h1>Notes Application</h1>
      <Link to="/createNotes">Create Notes</Link>
      <Link to="/viewNotes">View Notes</Link>
    </div>
  );
};

export default Navbar;
