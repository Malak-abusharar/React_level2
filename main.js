const sendData = () => {
  localStorage.setItem("field", "front end");
}
let showData = document.getElementById("showData");
const getData = () => {
  localStorage.getItem("field");
  showData.innerText=localStorage.getItem("field");
}
