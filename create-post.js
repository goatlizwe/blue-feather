import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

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

const postBtn = document.getElementById("postBtn");

postBtn.onclick = async () => {

    const text = document.getElementById("postText").value;

    const user = auth.currentUser;

    if (user) {

        await setDoc(doc(db, "posts", Date.now().toString()), {

            text: text,
            uid: user.uid,
            createdAt: Date.now()

        });

        alert("Post created 🪶");

    } else {

        alert("Please login first");

    }

};