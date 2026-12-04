import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
getFirestore,
collection,
addDoc,
serverTimestamp,
query,
orderBy,
onSnapshot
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


const messagesDiv = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");


const params = new URLSearchParams(window.location.search);

const friendId = params.get("user");


onAuthStateChanged(auth, (user)=>{


    if(!user){
        alert("Please login");
        return;
    }


    if(!friendId){
        alert("No friend selected");
        return;
    }


    const chatId = [user.uid, friendId]
    .sort()
    .join("_");



    sendBtn.onclick = async ()=>{


        const text = input.value.trim();


        if(text === ""){
            return;
        }


        await addDoc(
            collection(db,"chats",chatId,"messages"),
            {
                sender:user.uid,
                text:text,
                time:serverTimestamp()
            }
        );


        input.value = "";

    };



    const messagesQuery = query(
        collection(db,"chats",chatId,"messages"),
        orderBy("time")
    );



    onSnapshot(messagesQuery,(snapshot)=>{


        messagesDiv.innerHTML = "";


        snapshot.forEach((msg)=>{


            const data = msg.data();


            const message = document.createElement("div");

            message.className = "message";

            message.textContent = data.text;


            messagesDiv.appendChild(message);


        });


    });


});