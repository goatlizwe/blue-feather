import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
  setDoc,
  deleteDoc,
  getFirestore,
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

import {
  getAuth,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";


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


const slider = document.getElementById("friendsSlider");
const list = document.getElementById("friendsList");
const requestsContainer = document.getElementById("requestsContainer");



onAuthStateChanged(auth, async (user)=>{


if(!user){
    alert("Please login");
    return;
}



// ======================
// FRIEND REQUESTS
// ======================


const requestsQuery = query(
    collection(db,"friendRequests"),
    where("to","==",user.uid),
    where("status","==","pending")
);


const requestSnap = await getDocs(requestsQuery);
if(requestSnap.empty){
    requestsContainer.innerHTML = `
        <p class="empty-message">
            No new friend requests 🪶
        </p>
    `;
}


for(const requestDoc of requestSnap.docs){


const request = requestDoc.data();


const senderSnap = await getDoc(
    doc(db,"profiles",request.from)
);


let senderName = "Blue Feather User";


if(senderSnap.exists()){
    senderName = senderSnap.data().name;
}



const requestCard = document.createElement("div");


requestCard.className="profile-card";


requestCard.innerHTML = `

<h3>👤 ${senderName}</h3>

<p>Sent you a friend request</p>

<button class="acceptBtn">
✅ Accept
</button>

<button class="declineBtn">
❌ Decline
</button>

`;



requestsContainer.appendChild(requestCard);



const acceptBtn = requestCard.querySelector(".acceptBtn");
const declineBtn = requestCard.querySelector(".declineBtn");



acceptBtn.onclick = async()=>{


await setDoc(
doc(db,"friends",requestDoc.id),
{
user1:user.uid,
user2:request.from,
createdAt:Date.now()
}
);


await deleteDoc(
doc(db,"friendRequests",requestDoc.id)
);


alert("Friend added 🪶");


location.reload();


};



declineBtn.onclick = async()=>{


await deleteDoc(
doc(db,"friendRequests",requestDoc.id)
);


alert("Request declined");


location.reload();


};



}



// ======================
// LOAD FRIENDS
// ======================



const friends1 = query(
collection(db,"friends"),
where("user1","==",user.uid)
);


const friends2 = query(
collection(db,"friends"),
where("user2","==",user.uid)
);



const result1 = await getDocs(friends1);
const result2 = await getDocs(friends2);



async function showFriend(friendId){


const profileSnap = await getDoc(
doc(db,"profiles",friendId)
);


if(!profileSnap.exists()) return;



const friend = profileSnap.data();



// top slider


const circle = document.createElement("div");

circle.className="friend-circle";


circle.innerHTML=`

<div class="friend-avatar">
👤
</div>

<div>
${friend.name}
</div>

`;


slider.appendChild(circle);




// friend card


const card = document.createElement("div");

card.className="profile-card";


card.innerHTML=`

<h3>👤 ${friend.name}</h3>

<p>${friend.bio || ""}</p>


<button class="messageBtn">
💬 Message
</button>

`;



list.appendChild(card);



const messageBtn = card.querySelector(".messageBtn");


messageBtn.onclick = ()=>{


window.location.href =
`chat.html?user=${friendId}`;


};



}




for(const item of result1.docs){

await showFriend(item.data().user2);

}



for(const item of result2.docs){

await showFriend(item.data().user1);

}



});