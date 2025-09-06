import { Link } from "react-router-dom";
import "./App.css";
import "./theme.css";
import Page2 from "./Page2";
import { useContext } from "react";
import DataContext from "./context/DataContext";

function App() {
  const { feild, changeField, year, changeYear, count, changeCount, theme, changeTheme } = useContext(DataContext);

  return (
    <div className={`App ${theme}`}>
      <Link to="/Page2">Go to Page 2</Link>
      <br /> <br />
      <button
        style={{ marginBottom: 60 }}
        onClick={() => {
        changeTheme(theme == "ligth"? "dark" : "ligth");
        }}
      >
        Toggle Theme
      </button>
      <input
        type="checkbox"
        id="toggle_checkbox"
        onChange={() => {
        changeTheme(theme == "ligth"? "dark" : "ligth");
        }}
      />
      <label htmlFor="toggle_checkbox">
        <div id="star">
          <div className="star" id="star-1">
            ★
          </div>
          <div className="star" id="star-2">
            ★
          </div>
        </div>
        <div id="moon" />
      </label>
      <div className="th">
        <button className="ligth" style={{ marginRight: 26 }} 
          onClick={() => {changeTheme("ligth");
        }}>
          Ligth
        </button>
        <button
          className="dark"
          style={{ marginRight: 26 }}
            onClick={() => {
        changeTheme("dark");
        }}
        >
          Dark
        </button>
        <button
          className="gray"
          style={{ marginRight: 26 }}
          onClick={() => {
        changeTheme("gray");
        }}
        >
          Gray
        </button>
        <button
          className="pink"
          style={{ marginRight: 26 }}
          onClick={() => {
        changeTheme("pink");
        }}
        >
          Pink
        </button>
      </div>
      <h2>My field is {feild}</h2>
      <button onClick={() => {changeField();}}>change field</button>
      <br />
      <br />
      <h2>My exprience year is {year}</h2>
      <button onClick={() => {changeYear();}}>change year</button>
      <br />
      <br />
      <button onClick={() => {changeCount();}}>counter is {count}</button>
    </div>
  );
}

export default App;
