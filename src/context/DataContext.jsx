import { createContext, useReducer } from "react";
const DataContext= createContext();


const initialData = { feild: "front end", year: 3, count: 0, theme: "ligth" };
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


export function DataProvider({ children }) {
const [firstState, dispatch] = useReducer(reducer, initialData);


const changeField = () => {
dispatch({ type: "CHANGE_FEILD", newValue: "back end" });
};
return (
<DataContext.Provider value={{ ...firstState, changeField}}>
{children}
</DataContext.Provider>
);
}
export default DataContext;
