// Cole aqui a configuração do app Web do Firebase.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
const config={apiKey:"COLOQUE_SUA_API_KEY",authDomain:"SEU-PROJETO.firebaseapp.com",projectId:"SEU-PROJETO",storageBucket:"SEU-PROJETO.firebasestorage.app",messagingSenderId:"SEU_SENDER_ID",appId:"SEU_APP_ID"};
export const configured=!Object.values(config).some(v=>String(v).includes("COLOQUE_")||String(v).includes("SEU-")||String(v).includes("SEU_"));
const app=initializeApp(config);export const auth=getAuth(app);export const db=getFirestore(app);export const MUNICIPALITY_ID="demo-prefeitura";