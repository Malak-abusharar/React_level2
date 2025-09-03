import "./App.css";
import "./theme.css";
import { useReducer } from 'react';
// import { useState } from "react";

const initialScore = {feild:"front end", year:3,
   count:0, theme:"ligth"}

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FEILD":
          return { ...state, feild: action.newValue };

    default:
      return state;
  }
};
function App() {
const [allData, dispatch] = useReducer(reducer, initialScore);

  return (
    <div className={`App`}>

      <button style={{marginBottom: 60}} 
        // onClick={() => setColor(color==""? "dark" : "")}
        >Toggle Theme</button>


<input type="checkbox" id="toggle_checkbox"/>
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
          // onClick={() => setColor(" ")}
        >
          Ligth
        </button>
        <button
          className="dark"
          style={{ marginRight: 26 }}
          // onClick={() => setColor("dark")}
        >
          Dark
        </button>
        <button
          className="gray"
          style={{ marginRight: 26 }}
          // onClick={() => setColor("gray")}
        >
          Gray
        </button>
        <button
          className="pink"
          style={{ marginRight: 26 }}
          // onClick={() => setColor("pink")}
        >
          Pink
        </button>
      </div>
      <h2>My field is {allData.feild}</h2>
      <button onClick={() => dispatch({ type: "CHANGE_FEILD", newValue: "back end" })}>change field</button>
      <br />
      <br />
      <h2>My exprience year is </h2>
      {/* <button onClick={() => setYear("5")}>change year</button> */}
      <br />
      <br />
      {/* <button onClick={() => setCount(count + 10)}>counter is {count}</button> */}
    </div>
  );
}

export default App;
