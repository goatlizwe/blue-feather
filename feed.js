import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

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

const postsContainer = document.getElementById("postsContainer");

const postsQuery = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc")
);

const snapshot = await getDocs(postsQuery);

snapshot.forEach((doc) => {

    const post = doc.data();

    const postDiv = document.createElement("div");

    postDiv.innerHTML = `
        <h3>🪶 Blue Feather User</h3>
        <p>${post.text}</p>
        <hr>
    `;

    postsContainer.appendChild(postDiv);

});