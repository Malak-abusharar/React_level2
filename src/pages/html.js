import React from 'react';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import MainContent from '../comp/MainContent'
import { Helmet} from 'react-helmet-async';
import { useEffect } from 'react';
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router";
const Html = () => {
    let navigate = useNavigate();
  const [user, loading, error] = useAuthState(auth);
   useEffect(() => {
if(!user){
navigate("/")
}
  });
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
