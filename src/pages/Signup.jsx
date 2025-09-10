import React, { useState } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router";
const Signup = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
     let navigate = useNavigate();
  return (
    <div>
      <Helmet>
        <title>Sign up page</title>
      </Helmet>
      <Header />

      <main>
        <form>
          <p>
            Create a new account <span>🧡</span>
          </p>
          <input
            onChange={(eo) => {
              setemail(eo.target.value);
            }}
            required
            placeholder="E-mail"
            type="email"
          />
          <input
            onChange={(eo) => {
              setpassword(eo.target.value);
            }}
            required
            placeholder="Password"
            type="password"
          />
          <button
            onClick={(eo) => {
              eo.preventDefault();
              createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                  // Signed up
                  const user = userCredential.user;
                  // ...
                  console.log("doneeeee");
                  navigate("/")
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  // ..
                  console.log(errorMessage);
                });
            }}
          >
            Sign up
          </button>
          <p className="account">
            Already have an account <Link to="/Signin">Sign in</Link>
          </p>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Signup;
