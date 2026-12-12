import {  getAuth,  onAuthStateChanged,  signOut } from "./firebaseConfig.js";

const auth = getAuth();

let currentUserProfile = null;
let current_uid = null;

onAuthStateChanged(auth, (user) => {
  if (user) {

    const uid = user.uid;
    current_uid = uid
    console.log("user logged in")
    console.log(user);

  } else {
    console.log("user not logged in");
    window.location.replace("./login.html")  
  }
});

let logoutUser = async () => {
  try {
    await signOut(auth).then(() => {
      console.log("successfully sign out")
    })
  } catch (error) {
    console.error(error)
  }
}


document.querySelector('#btn-logout').addEventListener('click',()=>logoutUser())