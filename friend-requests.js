import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
getFirestore,
collection,
query,
where,
getDocs,
doc,
getDoc,
deleteDoc,
setDoc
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


const container = document.getElementById("requestsContainer");


const user = auth.currentUser;


if (user) {

    const requestsQuery = query(
        collection(db, "friendRequests"),
        where("to", "==", user.uid),
        where("status", "==", "pending")
    );


    const snapshot = await getDocs(requestsQuery);


    for (const requestDoc of snapshot.docs) {

        const request = requestDoc.data();


        const senderSnap = await getDoc(
            doc(db, "profiles", request.from)
        );


        let senderName = "Blue Feather User";


        if(senderSnap.exists()){
            senderName = senderSnap.data().name;
        }


        const card = document.createElement("div");


        card.innerHTML = `
    <h3>👤 ${senderName}</h3>

    <button id="acceptBtn">
    ✅ Accept
    </button>

    <button id="declineBtn">
    ❌ Decline
    </button>
`;

container.appendChild(card);


document.getElementById("acceptBtn").onclick = async () => {

    await setDoc(doc(db, "friends", requestDoc.id), {

        user1: user.uid,
        user2: request.from,
        createdAt: Date.now()

    });

    await deleteDoc(doc(db, "friendRequests", requestDoc.id));

    alert("Friend added 🪶");

    location.reload();

};


document.getElementById("declineBtn").onclick = async () => {

    await deleteDoc(doc(db, "friendRequests", requestDoc.id));

    alert("Request declined");

    location.reload();

};