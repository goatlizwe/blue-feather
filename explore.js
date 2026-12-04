import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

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

const exploreContainer = document.getElementById("usersContainer");

const postsQuery = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc")
);

const snapshot = await getDocs(postsQuery);

for (const postDoc of snapshot.docs) {

    const post = postDoc.data();

    let username = "Blue Feather User";

    if (post.uid) {

        const profileSnap = await getDoc(
            doc(db, "profiles", post.uid)
        );

        if (profileSnap.exists()) {
            username = profileSnap.data().name;
        }

    }

    const postCard = document.createElement("div");

    postCard.innerHTML = `
        <h3 onclick="window.location.href='user-profile.html?id=${post.uid}'" style="cursor:pointer;">
👤 ${username}
</h3>
        <p>${post.text}</p>

        <button>❤️ Like</button>
        <button>💬 Comment</button>
    `;

    exploreContainer.appendChild(postCard);

}