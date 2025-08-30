import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import MainContent from "../comp/MainContent";
import { Helmet} from 'react-helmet-async';

const Javascript = () => {
  return (
    <div>
      <Helmet>
        <title>java script page</title>
      </Helmet>
      <Header />
      <MainContent NamePage="JAVA SCRIPT" designer="malak" />
      <Footer />
    </div>
  );
};

export default Javascript;
