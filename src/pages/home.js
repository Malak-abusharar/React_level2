import React from 'react';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import MainContent from '../comp/MainContent'
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { Link } from "react-router-dom";
const Home = () => {
    const [user, loading, error] = useAuthState(auth);
    console.log(user)
  return (
    <div>
    <Header/>
     {user &&   <MainContent NamePage="HOME" designer="malak"/>}


      {!user && (
        <main>
          <p className="pls">
            Please <Link style={{ fontSize: "30px" }} to="/signin">
               sign in 
            </Link> to continue <spsn>🧡</spsn>
          </p>
        </main>
      )}

<Footer/>
    </div>
  );
}

export default Home;
