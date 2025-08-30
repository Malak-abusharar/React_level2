import React from 'react';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import MainContent from '../comp/MainContent'
import { Helmet} from 'react-helmet-async';

const Html = () => {
  return (
    <div>
      <Helmet>
              <title>html page</title>
            </Helmet>
<Header/>
  <MainContent NamePage="HTML" designer="malak"/>
<Footer/>
    </div>
  );
}

export default Html;
