import "./App.css";
import "./theme.css";
import { useState } from "react";
function App() {
  const [field, setField] = useState("front end");
  const [year, setYear] = useState("3");
  const [count, setCount] = useState(0);
  const [color, setColor] = useState(" ");

  return (
    <div className={`App ${color}`}>

      <button style={{marginBottom: 60}} 
        onClick={() => setColor(color==""? "dark" : "")}>Toggle Theme</button>


<input type="checkbox" id="toggle_checkbox" onChange={() => setColor(color==""? "dark" : "")}/>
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
          onClick={() => setColor(" ")}
        >
          Ligth
        </button>
        <button
          className="dark"
          style={{ marginRight: 26 }}
          onClick={() => setColor("dark")}
        >
          Dark
        </button>
        <button
          className="gray"
          style={{ marginRight: 26 }}
          onClick={() => setColor("gray")}
        >
          Gray
        </button>
        <button
          className="pink"
          style={{ marginRight: 26 }}
          onClick={() => setColor("pink")}
        >
          Pink
        </button>
      </div>
      <h2>My field is {field}</h2>
      <button onClick={() => setField("back end")}>change field</button>
      <br />
      <br />
      <h2>My exprience year is {year}</h2>
      <button onClick={() => setYear("5")}>change year</button>
      <br />
      <br />
      <button onClick={() => setCount(count + 10)}>counter is {count}</button>
    </div>
  );
}

export default App;
