<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDnZH19igAnPuN5HBy2r0js1Y0jGf0Nl5k",
    authDomain: "nexus-12dca.firebaseapp.com",
    projectId: "nexus-12dca",
    storageBucket: "nexus-12dca.firebasestorage.app",
    messagingSenderId: "291502761941",
    appId: "1:291502761941:web:2745b05b0e3003a7787f5c",
    measurementId: "G-ZDWYGGE0YE"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
