import React from "react";
import "./MainContent.css";
const MainContent = ({ NamePage, designer }) => {
  return (
    <div>
      <main>
        {NamePage} Page
        <br />
        Designed by {designer}
      </main>
    </div>
  );
};

export default MainContent;
