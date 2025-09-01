import "./App.css";

function App() {
  let field = "front end";
  let changefield = () => {
    console.log("helllllo");
    field = "back end";
  };
  return (
    <>
      <h2>My field is {field}</h2>
      <button onClick={changefield}>change field</button>
    </>
  );
}

export default App;
