
import "./App.css";
import { useState, useEffect } from 'react';
function App() {
  const [myName, setmyName] = useState("malak");
  const [counter, setcounter] = useState(1);

  //first use
//  useEffect(() => {
//   console.log("hiiiiiiiiiiiiiiiiiiiii")
//   });

  //second use
 useEffect(() => {
  console.log("hiiiiiiiiiiiiiiiiiiiii")
  }, []);

    //third use
//  useEffect(() => {
//   console.log("hiiiiiiiiiiiiiiiiiiiii")
//   }, [myName]);
 useEffect(() => {
  console.log("hiiiiiiiiiiiiiiiiiiiii")
  }, [counter]);


  return (
    <div className="App">
      <h2>My name is {myName}</h2>

      <button
        onClick={() => {
          setmyName("hala");
        }}
      >
        Change name
      </button>

      <br />
      <br />
      <br />
      <br />

      <button onClick={() => {
setcounter(counter + 1)
}}>Counter : {counter}</button>
    </div>
  );
}

export default App;
