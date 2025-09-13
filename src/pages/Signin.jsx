import { useState } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
  import "./signin.css"
import { useNavigate } from "react-router";
const Signin = () => {
     let navigate = useNavigate();
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
    const [hasError, sethasError] = useState(false);
  const [firebaseError, setfirebaseError] = useState("");

  return (
    <div>
      <Helmet>
        <title>Sign in page</title>
      </Helmet>
      <Header />

      <main>
        <from className="forget-password">
          <div className="close">X </div>
<input required placeholder="Email: " type="email"></input>
      <button >Reset email</button>
      <p className="check-email">Please check your email to reset password</p>
        </from>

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
                   sethasError(true)
                switch (errorCode) {
                  case "auth/invalid-email":
                    setfirebaseError("Wrong Email")
                    break;
                  case "auth/user-not-found":
                    setfirebaseError("Wrong Email")
                    break;
                  case "auth/missing-password":
                    setfirebaseError("Missing Password")
                    break;
                    case "auth/invalid-credential":
                      setfirebaseError("Wrong Email or Password")
                        break;
                  case "auth/too-many-requests":
                    setfirebaseError("Too many requests, please try again later")
                    break;
                  default:
                    setfirebaseError("Please check your email & password")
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
           {hasError && <p>{firebaseError}</p>}
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Signin;
