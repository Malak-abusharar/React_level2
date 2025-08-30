import React from 'react';
import { Helmet} from 'react-helmet-async';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import MainContent from '../comp/MainContent'
const Css = () => {
  return (
    <div>
      <Helmet>
        <title>css page</title>
        <meta name="description" content="csssssss"/>
      </Helmet>
      <p>css page</p>
  <Header/>
  <MainContent NamePage="CSS" designer="malak"/>
<Footer/>
    </div>
  );
}

export default Css;
