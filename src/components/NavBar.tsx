import { NavLink } from "react-router-dom";
import { AuthContext } from "../App";
import { useContext } from "react";

function NavBar() {
  //const accessToken = localStorage.getItem("accessToken");
  const { isAuth, setAuthState } = useContext(AuthContext);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    alert("User logged out successfully!");
  };

  return (
    <div>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        {isAuth ? (
          <>
            <NavLink to="/profile">Profile</NavLink>
            <button className="logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/registerpage">RegisterPage</NavLink>
            <NavLink to="/questionset/list">QuestionSet</NavLink>
            <NavLink to="/loginpage">LoginPage</NavLink>
          </>
        )}
      </nav>
      {/* Add more navigation items as needed */}
    </div>
  );
}
export default NavBar;
