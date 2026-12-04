import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

alert("edit-profile.js loaded");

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

const saveBtn = document.getElementById("saveProfileBtn");

onAuthStateChanged(auth, (user) => {

    if (user) {

        alert("Logged in: " + user.uid);

        saveBtn.onclick = async () => {

            const name = document.getElementById("newName").value;
            const bio = document.getElementById("newBio").value;

            try {

                await setDoc(doc(db, "profiles", user.uid), {
                    name: name,
                    bio: bio
                });

                alert("Profile saved 🪶");

            } catch (error) {

                alert(error.message);

            }

        };

    } else {

        alert("No user logged in");

    }

});