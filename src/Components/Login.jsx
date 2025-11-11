import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();
githubProvider.addScope("user:email");

const Login = () => {
  const [user, setUser] = useState(null);

  const handeGoogleSinging = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGithubSign = () => {
    signInWithPopup(auth, githubProvider)
      .then((result) => {
        console.log(result.user);
        const loggeduser = result.user;
        if (!loggeduser.email) {
          if (loggeduser.providerData) {
            const gitProvider = loggeduser.providerData.find(
              (p) => p.providerId === "github.com"
            );
            if (gitProvider && gitProvider.email) {
              loggeduser.email = gitProvider.email;
            }
          }
        }
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleSingOut = () => {
    signOut(auth)
      .then(() => {
        setUser(null);
        console.log("singed out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <h2>Login please</h2>
      {/* <button onClick={handeGoogleSinging}>Sign In With Google</button>
      <button onClick={handleSingOut}>Sign out</button> */}

      {user ? (
        <button onClick={handleSingOut}>Sign out</button>
      ) : (
        <>
          <button onClick={handeGoogleSinging}>Sign In With Google</button> <br />
          <button onClick={handleGithubSign}>Sign In With Github</button>
        </>
      )}

      {user && (
        <div>
          <h3>{user.displayName}</h3>
          <p>{user.email}</p>
          <img src={user.photoURL} alt="" />
        </div>
      )}
    </div>
  );
};

export default Login;
