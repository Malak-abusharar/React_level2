import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import { useContext } from "react";
import DataContext from "../context/DataContext";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { getAuth, signOut } from "firebase/auth";
const Header = () => {
  const [user, loading, error] = useAuthState(auth);
  const { theme, changeTheme } = useContext(DataContext);
  return (
    <div className="myheader">
      <header className="hide-when-mobile malak">
        <h1>
          <Link to="/">React Course</Link>
        </h1>
        <button
          className="th"
          onClick={() => {
            changeTheme(theme === "light" ? "dark" : "light");
          }}
        >
          {theme}
        </button>
        <ul className="flex">
          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Signup">
                Sign up
              </NavLink>
            </li>
          )}
          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Signin">
                Sign in
              </NavLink>
            </li>
          )}
          {user && (
            <li
              className="main-list"
              onClick={() => {
                signOut(auth)
                  .then(() => {
                    // Sign-out successful.
                    console.log("done");
                  })
                  .catch((error) => {
                    // An error happened.
                    console.log("error");
                  });
              }}
            >
              <NavLink className="main-link signout">Sign out</NavLink>
            </li>
          )}

          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/html">
                HTML
              </NavLink>
              <ul className="sub-ul">
                <li>
                  <NavLink to="/html">Full Course</NavLink>
                </li>
                <li>
                  <NavLink to="/html">Crash Course</NavLink>
                </li>
                <li>
                  <NavLink to="/html">learn in 1h</NavLink>
                </li>
              </ul>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/css">
                CSS
              </NavLink>
              <ul className="sub-ul">
                <li>
                  <NavLink to="/css">Full Course</NavLink>
                </li>
                <li>
                  <NavLink to="/css">CSS Examples</NavLink>
                </li>
                <li className="mini-projects">
                  <NavLink to="/css">mini projects&nbsp; + </NavLink>
                  <ul className="sub-sub-ul">
                    <li>
                      <NavLink to="/css">project 1</NavLink>
                    </li>
                    <li>
                      <NavLink to="/css">project 2</NavLink>
                    </li>
                    <li>
                      <NavLink to="/css">project 3</NavLink>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/javascript">
                JavaScript
              </NavLink>
              <ul className="sub-ul sub-of-js">
                <li>
                  <NavLink to="/javascript">coming soon🔥</NavLink>
                </li>
              </ul>
            </li>
          )}
        </ul>
      </header>
      <header className="show-when-mobile">
        <h1>React Course</h1>
        <label className="absolute" htmlFor="burger">
          <i className="fas fa-bars" />
        </label>
        <input id="burger" type="checkbox" />
        <div className="show-on-click">
          <div className="main-div">
            <label htmlFor="html">
              HTML <i className="fas fa-plus" />
            </label>
            <input id="html" type="checkbox" />
            <ul className="sub-div">
              <li>
                <NavLink to="/html">Full Course</NavLink>
              </li>
              <li>
                <NavLink to="/html">Crash Course</NavLink>
              </li>
              <li>
                <NavLink to="/html">learn in 1h</NavLink>
              </li>
            </ul>
          </div>
          <div className="main-div">
            <label htmlFor="css">
              CSS <i className="fas fa-plus" />
            </label>
            <input id="css" type="checkbox" />
            <ul className="sub-div">
              <li>
                <NavLink to="/css">Full Course</NavLink>
              </li>
              <li>
                <NavLink to="/css">CSS Examples</NavLink>
              </li>
              <li>
                <label className="mini-projects" htmlFor="mini">
                  mini projects <i className="fas fa-plus" />
                </label>
                <input id="mini" type="checkbox" />
                <ul className="sub-sub-div">
                  <li>
                    <NavLink to="/css">project 1</NavLink>
                  </li>
                  <li>
                    <NavLink to="/css">project 2</NavLink>
                  </li>
                  <li>
                    <NavLink to="/css">project 3</NavLink>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="main-div">
            <label htmlFor="js">
              JavaScript <i className="fas fa-plus" />
            </label>
            <input id="js" type="checkbox" />
            <ul className="sub-div">
              <li>
                <NavLink to="/javascript">coming soon🔥</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
