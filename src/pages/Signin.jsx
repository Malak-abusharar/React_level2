import { useState } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router";
const Signin = () => {
   let navigate = useNavigate();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [hasError, sethasError] = useState(false);
  return (
    <div>
      <Helmet>
        <title>Sign in page</title>
      </Helmet>
      <Header />

      <main>
        <form>
          <input
            onChange={(eo) => {
              setemail(eo.target.value);
            }}
            required
            type="email"
          />
          <input
            onChange={(eo) => {
              setpassword(eo.target.value);
            }}
            required
            type="password"
          />
          <button
            onClick={(eo) => {
              eo.preventDefault();
              signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                  // Signed in
                  const user = userCredential.user;
                  // ...
                  console.log("doneeee");
                  navigate("/")
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  console.log(errorMessage);
                  switch (errorCode){
                    case "auth/invalid-email":
                      sethasError("wrong email")
                      break;
    case "auth/invalid-credential":
                      sethasError("wrong email or password")
                      break;

                      default:
                        sethasError("please check your email & password")
                        break;
                  }
            
                });
            }}
          >
            Sign in
          </button>
          <p className="account">
            Do not have account <Link to="/Signup">Sign up</Link>
          </p>
          {true && <p>{hasError}</p> }
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Signin;
