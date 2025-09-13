import React from 'react';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import MainContent from '../comp/MainContent'
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { Link } from "react-router-dom";
import { Helmet} from 'react-helmet-async';
import { getAuth, sendEmailVerification } from "firebase/auth";
const Home = () => {
    const [user, loading, error] = useAuthState(auth);
    console.log(user)
    if (loading) {
    return (
      <div>
        <Header/>
        <main className="load">
          <p>Loading.....</p>
        </main>
        <Footer/>
        
      </div>
    );
  }
   if (error) {
    return (
      <div>
        <p>Error: {error}</p>
      </div>
    );
  }
  if(user){
if(user.emailVerified){
  return(
        <div>
          <Helmet>
              <title>Home page</title>
            </Helmet>
        <Header/>
        <main >
          welcome : {user.displayName} <sapn>🧡</sapn>
        </main>
        <Footer/>
        
      </div>
  )
}

    if(!user.emailVerified){
return(
    <div>
          <Helmet>
              <title>Home page</title>
            </Helmet>
        <Header/>
        <main >
          welcome : {user.displayName} <sapn>🧡</sapn>
          <p className="pro">Please verify your email to continue</p>
            <button onClick={() => {
              sendEmailVerification(auth.currentUser)
  .then(() => {
    // Email verification sent!
  console.log("Send a user a verification email")
  });
            }
            } className="delete">Send email</button>
        </main>
        <Footer/>
        
      </div>
)
}
  }
  if (!user){
return (
    <div>
    <Header/>
     {user &&   <MainContent NamePage="HOME" designer="malak"/>}
    
        <main>
          <p className="pls">
            Please <Link style={{ fontSize: "30px" }} to="/signin">
               sign in 
            </Link> to continue <spsn>🧡</spsn>
          </p>
        </main>

<Footer/>
    </div>
  );
  }
  
}

export default Home;
