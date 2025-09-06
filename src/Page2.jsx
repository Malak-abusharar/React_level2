import React from 'react';
import {useContext } from "react";
import DataContext from "./context/DataContext";

const Page2 = () => {
  const {feild} = useContext(DataContext);

  return (
    <div>
      <h2>welcome in page 2</h2>
    <h2>My field is {feild}</h2>
    </div>
  );
}

export default Page2;
