import "./App.css";
import { useState } from "react";
function App() {
const [field, setField] = useState("front end");
const [year, setYear] = useState("3");
const [count, setCount] = useState(0);
  return (
    <>
      <h2>My field is {field}</h2>
      <button onClick={() => setField("back end")}>change field</button>
      <br/><br/>
      <h2>My exprience year is {year}</h2>
      <button onClick={() => setYear("5")}>change year</button>
           <br/><br/>
        <button onClick={() => setCount(count+10)}>counter is {count}</button>
    </>
  );
}

export default App;
