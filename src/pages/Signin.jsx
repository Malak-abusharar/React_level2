import Header from '../comp/Header'
import Footer from '../comp/Footer'
import { Link } from "react-router-dom";
import { Helmet} from 'react-helmet-async';

const Signin = () => {
  return (
    <div>
                <Helmet>
              <title>Sign in page</title>
            </Helmet>
<Header/>
 
<main>
  <form>
    <input required type="email"/>
    <input required type="password"/>
    <button>Sign in</button>
    <p className='account'>Do not have account <Link to="/Signup">Sign up</Link></p>
  </form>
</main>

<Footer/>
    </div>
  );
}

export default Signin;
