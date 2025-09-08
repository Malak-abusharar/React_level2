import React from 'react';
import Header from '../comp/Header'
import Footer from '../comp/Footer'
import { Link } from "react-router-dom";
import { Helmet} from 'react-helmet-async';
const Signup = () => {
  return (
    <div>
          <Helmet>
              <title>Sign up page</title>
            </Helmet>
<Header/>
 
<main>
  <form>
    <p>Create a new account <span>🧡</span></p>
    <input required type="email"/>
    <input required type="password"/>
    <button>Sign up</button>
    <p className='account'>Already have an account <Link to="/Signin">Sign in</Link></p>
  </form>
</main>

<Footer/>
    </div>
  );
}

export default Signup;
