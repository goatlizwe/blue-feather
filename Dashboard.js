import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBHMAlEuxsK9V1V0sDilWrP_dlzGCO4v_Q",
  authDomain: "blue-feather-networks-inc-co.firebaseapp.com",
  projectId: "blue-feather-networks-inc-co",
  storageBucket: "blue-feather-networks-inc-co.firebasestorage.app",
  messagingSenderId: "414397459622",
  appId: "1:414397459622:web:f5b65fc996b585bb881867"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    const profileRef = doc(db, "profiles", user.uid);
    const docSnap = await getDoc(profileRef);

    if (docSnap.exists()) {
        document.getElementById("profileName").textContent = docSnap.data().name;
        document.querySelector(".bio").textContent = docSnap.data().bio;
    }

});