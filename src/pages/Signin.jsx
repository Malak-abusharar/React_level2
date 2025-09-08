import { useState } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
const Signin = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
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
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  console.log(errorMessage);
                });
            }}
          >
            Sign in
          </button>
          <p className="account">
            Do not have account <Link to="/Signup">Sign up</Link>
          </p>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Signin;
