// Firebase 초기화 + Analytics 이벤트 기록
// 웹 앱의 apiKey는 비밀키가 아니라 프로젝트 식별용 값이라 코드에 들어가도 괜찮아요.
// (데이터 보호는 Firebase 보안 규칙과 API 키 제한으로 해요.)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics, isSupported, logEvent } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBaPp7pd62x3C05IlQnKx1ypRC7xsghvPI",
  authDomain: "dog1-48f7b.firebaseapp.com",
  projectId: "dog1-48f7b",
  storageBucket: "dog1-48f7b.firebasestorage.app",
  messagingSenderId: "30836814745",
  appId: "1:30836814745:web:d0fcd5b68097debe805908",
  measurementId: "G-WM1M3B3JT3",
};

const app = initializeApp(firebaseConfig);

if (await isSupported()) {
  const analytics = getAnalytics(app);
  const send = (name, params) => logEvent(analytics, name, params);
  // index.html이 Firebase 로딩 전에 쌓아둔 이벤트를 먼저 보내요
  (window.__trackQueue || []).forEach(([n, p]) => send(n, p));
  window.__trackQueue = [];
  window.__trackSend = send;
  console.log("[뭐먹게] Firebase Analytics 연결됨");
} else {
  console.warn("[뭐먹게] 이 환경에서는 Analytics를 쓸 수 없어요");
}
