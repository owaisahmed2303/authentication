
import { getAuth, createUserWithEmailAndPassword }  from "./firebaseConfig.js"
import { GoogleAuthProvider,onAuthStateChanged,getDocs, addDoc, deleteDoc } from "./firebaseConfig.js";

const auth = getAuth()
let isRegisterState = false;

onAuthStateChanged(auth, (user) => {   
    if (user) {

        const uid = user.uid;
        console.log("user logged in")
        console.log(user)

        if (!isRegisterState) {

            window.location.replace("./dashboard.html")  /// dashboard page
        }

    } else {
        console.log("user not logged in");
    }
});


let userName=document.getElementById('usernameInp');
let userEmail=document.getElementById('emailInp');

let registerAccount=async ()=>{
    try {
        let passwordInp = document.getElementById('passwordInp');
         await  createUserWithEmailAndPassword(auth,userEmail.value,passwordInp.value)

         alert("successfully registered!")
         window.location.replace("./dashboard.html")
        
    } catch (error) {
        console.error(error)
    }





}

document.querySelector("#btn-register").addEventListener('click',()=>registerAccount())

