// Configuração do app Web do Firebase — Portal Municipal.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const config = {
  apiKey: "AIzaSyApZjcyQxTR7f1teP2ZRH1-69_E83x0CCE",
  authDomain: "portal-municipal-4546b.firebaseapp.com",
  projectId: "portal-municipal-4546b",
  storageBucket: "portal-municipal-4546b.firebasestorage.app",
  messagingSenderId: "824255824057",
  appId: "1:824255824057:web:0940253ffb5161b8af5b68",
  measurementId: "G-ZZ6E7G437S"
};

export const configured = true;
const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const MUNICIPALITY_ID = "demo-prefeitura";
