import { AdminPortal } from 'firebase-section-content-sdk';

// const firebaseConfig = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_AUTH_DOMAIN",
//   databaseURL: "YOUR_DATABASE_URL",
//   projectId: "db-for-websites",
//   storageBucket: "YOUR_STORAGE_BUCKET",
//   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
//   appId: "YOUR_APP_ID",
// };

const firebaseConfig = {
  apiKey: "AIzaSyCc0PM2eL0dxkmsg9sL1XxdmT0vyFEj2YI",
  authDomain: "db-for-websites.firebaseapp.com",
  projectId: "db-for-websites",
  storageBucket: "db-for-websites.firebasestorage.app",
  messagingSenderId: "1008890549084",
  appId: "1:1008890549084:web:b9c497ce182c55c6066799"
};

function AdminRoute() {
  return <AdminPortal config={firebaseConfig} />;
}

export default AdminRoute;
