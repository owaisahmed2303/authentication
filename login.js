import { GoogleAuthProvider,signInWithPopup,getAuth,onAuthStateChanged,signInWithEmailAndPassword } from "./firebaseConfig.js"
const auth = getAuth();

const googleProvider = new GoogleAuthProvider();
let userEmail = document.getElementById('emailInp');
let password = document.getElementById('passwordInp');

onAuthStateChanged(auth, (user) => {
    if (user) {

        const uid = user.uid;
        console.log("user logged in")
        console.log(user)
        window.location.replace("./dashboard.html")  
    } else {
        console.log("user not logged in");
    }
});
let signinUser = async () => {
    try {
        await signInWithEmailAndPassword(auth, userEmail.value, password.value)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log("login successfully => ", user);
            });

    } catch (error) {
        console.error(error);
    }
}

let googleSignIn = async () => {
    try {
        signInWithPopup(auth, googleProvider)
            .then((result) => {
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                const user = result.user;
              
            })

    } catch (error) {
        console.error(error)
    }
}

document.getElementById("btn-login").addEventListener('click',()=>signinUser())
document.getElementById("btn-google").addEventListener('click',()=>googleSignIn())

