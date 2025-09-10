import React from 'react';
import { Helmet} from 'react-helmet-async';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import MainContent from '../comp/MainContent'
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
const Css = () => {
    const [user, loading, error] = useAuthState(auth);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user]);

  return (
    <div>
      <Helmet>
        <title>css page</title>
        <meta name="description" content="csssssss"/>
      </Helmet>
  <Header/>
  <MainContent NamePage="CSS" designer="malak"/>
<Footer/>
    </div>
  );
}

export default Css;
