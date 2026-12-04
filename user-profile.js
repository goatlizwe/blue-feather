import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import { 
getFirestore, 
doc, 
getDoc, 
collection, 
addDoc, 
query, 
where, 
getDocs 
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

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

// Get user ID from the link
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");


if (userId) {

    // Load profile
    const profileSnap = await getDoc(
        doc(db, "profiles", userId)
    );


    if (profileSnap.exists()) {

        const user = profileSnap.data();

        document.getElementById("userName").textContent =
        user.name;

        document.getElementById("userBio").textContent =
        user.bio;

    }
const addFriendBtn = document.getElementById("addFriendBtn");

addFriendBtn.onclick = async () => {

    const currentUser = auth.currentUser;

    if (!currentUser) {
        alert("Please login first");
        return;
    }

    if (currentUser.uid === userId) {
        alert("You cannot add yourself");
        return;
    }

    await addDoc(collection(db, "friendRequests"), {

        from: currentUser.uid,
        to: userId,
        status: "pending",
        createdAt: Date.now()

    });

    alert("Friend request sent 🪶");

};

    // Load user's posts
    const postsQuery = query(
        collection(db, "posts"),
        where("uid", "==", userId)
    );


    const postsSnap = await getDocs(postsQuery);


    const postsContainer = document.getElementById("userPosts");


    postsSnap.forEach((postDoc)=>{

        const post = postDoc.data();

        const postCard = document.createElement("div");

        postCard.className = "profile-card";

        postCard.innerHTML = `
            <p>${post.text}</p>
            <button>❤️ Like</button>
            <button>💬 Comment</button>
        `;


        postsContainer.appendChild(postCard);

    });

}