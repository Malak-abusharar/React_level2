import "./App.css";
import "./theme.css";
import { useReducer } from "react&quot;;

const initialScore = { feild: "front end", year: 3, count: 0, theme: "ligth" };

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FEILD":
      return { ...state, feild: action.newValue };
    case "CHANGE_YEAR":
      return { ...state, year: action.newValue };
    case "CHANGE_COUNT":
      return { ...state, count: action.newValue };
    case "CHANGE_THEME":
      return { ...state, theme: action.newValue };
    default:
      return state;
  }
};
function App() {
  const [allData, dispatch] = useReducer(reducer, initialScore);

  return (
    <div className={`App ${allData.theme}`}>
      <button
        style={{ marginBottom: 60 }}
        onClick={() => {
          dispatch({
            type: "CHANGE_THEME",
            newValue: allData.theme == "ligth" ? "dark" : "ligth",
          });
        }}
      >
        Toggle Theme
      </button>

      <input
        type="checkbox"
        id="toggle_checkbox"
        onChange={() => {
          dispatch({
            type: "CHANGE_THEME",
            newValue: allData.theme == "ligth" ? "dark" : "ligth",
          });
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
        <button
          className="ligth"
          style={{ marginRight: 26 }}
          onClick={() => {
            dispatch({ type: "CHANGE_THEME", newValue: "ligth" });
          }}
        >
          {" "}
          Ligth{" "}
        </button>
        <button
          className="dark"
          style={{ marginRight: 26 }}
          onClick={() => {
            dispatch({ type: "CHANGE_THEME", newValue: "dark" });
          }}
        >
          {" "}
          Dark
        </button>
        <button
          className="gray"
          style={{ marginRight: 26 }}
          onClick={() => {
            dispatch({ type: "CHANGE_THEME", newValue: "gray" });
          }}
        >
          {" "}
          Gray{" "}
        </button>
        <button
          className="pink"
          style={{ marginRight: 26 }}
          onClick={() => {
            dispatch({ type: "CHANGE_THEME", newValue: "pink" });
          }}
        >
          {" "}
          Pink
        </button>
      </div>
      <h2>My field is {allData.feild}</h2>
      <button
        onClick={() => dispatch({ type: "CHANGE_FEILD", newValue: "back end" })}
      >
        change field
      </button>
      <br />
      <br />
      <h2>My exprience year is {allData.year}</h2>
      <button onClick={() => dispatch({ type: "CHANGE_YEAR", newValue: 5 })}>
        change year
      </button>
      <br />
      <br />
      <button
        onClick={() =>
          dispatch({ type: "CHANGE_COUNT", newValue: allData.count + 1 })
        }
      >
        counter is {allData.count}
      </button>
    </div>
  );
}

export default App;
