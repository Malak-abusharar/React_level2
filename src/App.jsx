import { Link } from "react-router-dom";
import "./App.css";
import "./theme.css";
import Page2 from "./Page2";
import { useContext } from "react";
import DataContext from "./context/DataContext";

function App() {
  const { feild, changeField } = useContext(DataContext);

  return (
    <div className={`App`}>
      <Link to="/Page2">Go to Page 2</Link>
      <br /> <br />
      <button
        style={{ marginBottom: 60 }}
        onClick={() => {
          // dispatch({
          //   type: "CHANGE_THEME",
          //   newValue: allData.theme == "ligth" ? "dark" : "ligth",
          // });
        }}
      >
        Toggle Theme
      </button>
      <input
        type="checkbox"
        id="toggle_checkbox"
        onChange={() => {
          // dispatch({
          //   type: "CHANGE_THEME",
          //   newValue: allData.theme == "ligth" ? "dark" : "ligth",
          // });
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
        <button className="ligth" style={{ marginRight: 26 }}>
          Ligth
        </button>
        <button
          className="dark"
          style={{ marginRight: 26 }}
          onClick={() => {
            // dispatch({ type: "CHANGE_THEME", newValue: "dark" });
          }}
        >
          Dark
        </button>
        <button
          className="gray"
          style={{ marginRight: 26 }}
          onClick={() => {
            // dispatch({ type: "CHANGE_THEME", newValue: "gray" });
          }}
        >
          Gray
        </button>
        <button
          className="pink"
          style={{ marginRight: 26 }}
          onClick={() => {
            // dispatch({ type: "CHANGE_THEME", newValue: "pink" });
          }}
        >
          Pink
        </button>
      </div>
      <h2>My field is {feild}</h2>
      <button
        onClick={() => {
          changeField();
        }}
      >
        change field
      </button>
      <br />
      <br />
      <h2>My exprience year is</h2>
      <button>change year</button>
      <br />
      <br />
      <button>counter is</button>
    </div>
  );
}

export default App;
