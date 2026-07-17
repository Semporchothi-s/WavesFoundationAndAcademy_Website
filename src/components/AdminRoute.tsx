import { AdminPortal } from 'firebase-section-content-sdk';

// const firebaseConfig = {
//   apiKey: "AIzaSyCc0PM2eL0dxkmsg9sL1XxdmT0vyFEj2YI",
//   authDomain: "db-for-websites.firebaseapp.com",
//   projectId: "db-for-websites",
//   storageBucket: "db-for-websites.firebasestorage.app",
//   messagingSenderId: "1008890549084",
//   appId: "1:1008890549084:web:b9c497ce182c55c6066799"
// };

const firebaseConfig = {
  apiKey: "AIzaSyDblkc_gQr_JxRvla0ibAlxzdeb3U4RbBo",
  authDomain: "db-for-websites-v2.firebaseapp.com",
  projectId: "db-for-websites-v2",
  storageBucket: "db-for-websites-v2.firebasestorage.app",
  messagingSenderId: "174709747524",
  appId: "1:174709747524:web:d945beea9244423e3eb111"
};

function AdminRoute() {
  return <AdminPortal config={firebaseConfig} />;
}

export default AdminRoute;
