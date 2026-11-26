import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp, deleteDoc, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const ready=Object.values(firebaseConfig).every(v=>v && !String(v).includes("YOUR_"));
if(!ready){window.VACloud={enabled:false,saveProgress:async()=>{},clearProgress:async()=>{},getLessons:async()=>[],adminLogin:async()=>{},studentLogin:async()=>{},studentRegister:async()=>{},studentLogout:async()=>{},adminLogout:async()=>{},isAdmin:async()=>false,saveLesson:async()=>{},deleteLesson:async()=>{}};console.warn("V Academy: Firebase config is not set yet.");}
else {
  const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
  const adminDoc=uid=>doc(db,"admins",uid);
  async function isAdminUser(user=auth.currentUser){if(!user||user.isAnonymous)return false;const snap=await getDoc(adminDoc(user.uid));return snap.exists()&&snap.data()?.active===true;}
  window.VACloud={enabled:true,uid:null,db,auth,
    get currentUser(){return auth.currentUser;},
    async loadProgress(){if(!auth.currentUser||auth.currentUser.isAnonymous)return null;const snap=await getDoc(doc(db,"studentProgress",auth.currentUser.uid));return snap.exists()?snap.data().state:null;},
    async saveProgress(state){if(!auth.currentUser||auth.currentUser.isAnonymous)return;await setDoc(doc(db,"studentProgress",auth.currentUser.uid),{state,updatedAt:serverTimestamp()},{merge:true});},
    async clearProgress(){if(!auth.currentUser||auth.currentUser.isAnonymous)return;await deleteDoc(doc(db,"studentProgress",auth.currentUser.uid));},
    async getLessons(){const snap=await getDocs(query(collection(db,"lessons"),orderBy("order","asc")));return snap.docs.map(d=>({id:d.id,...d.data()}));},
    async studentLogin(email,password){return (await signInWithEmailAndPassword(auth,email,password)).user;},
    async studentRegister(email,password,displayName){const cred=await createUserWithEmailAndPassword(auth,email,password);if(displayName?.trim())await updateProfile(cred.user,{displayName:displayName.trim()});return cred.user;},
    async studentLogout(){await signOut(auth);},
    async adminLogin(email,password){return (await signInWithEmailAndPassword(auth,email,password)).user;},
    async adminLogout(){await signOut(auth);},
    async isAdmin(){return isAdminUser();},
    async saveLesson(lesson){if(!await isAdminUser())throw new Error("دسترسی مدیر تأیید نشد.");const id=lesson.id||doc(collection(db,"lessons")).id;const payload={title:String(lesson.title||""),duration:String(lesson.duration||"۵ دقیقه"),kicker:String(lesson.kicker||"V ACADEMY"),blocks:Array.isArray(lesson.blocks)?lesson.blocks:[],order:Number(lesson.order)||0,updatedAt:serverTimestamp(),updatedBy:auth.currentUser.uid};await setDoc(doc(db,"lessons",id),payload,{merge:true});return id;},
    async deleteLesson(id){if(!await isAdminUser())throw new Error("دسترسی مدیر تأیید نشد.");await deleteDoc(doc(db,"lessons",id));}
  };
  onAuthStateChanged(auth,async user=>{window.VACloud.uid=user?.uid||null;window.dispatchEvent(new CustomEvent("va-auth-state",{detail:{user}}));if(!user||user.isAnonymous)return;try{if(await isAdminUser(user))window.dispatchEvent(new CustomEvent("va-admin-auth-state",{detail:{user,admin:true}}));}catch(e){window.dispatchEvent(new CustomEvent("va-admin-auth-state",{detail:{user,admin:false,error:e.message}}));}});
  if(location.pathname.endsWith("admin.html"))sessionStorage.setItem("va-admin-mode","1");else sessionStorage.removeItem("va-admin-mode");
  onAuthStateChanged(auth,async user=>{if(!user||user.isAnonymous)return;try{const cloud=await window.VACloud.loadProgress();if(cloud&&typeof cloud==="object")window.dispatchEvent(new CustomEvent("va-cloud-progress-loaded",{detail:cloud}));}catch(err){console.warn("Progress cloud load failed",err);}});
}
