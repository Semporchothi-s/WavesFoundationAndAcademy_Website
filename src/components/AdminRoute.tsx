import { AdminPortal } from 'firebase-section-content-sdk';
import { firebaseConfig } from '../firebaseConfig';

function AdminRoute() {
  return <AdminPortal config={firebaseConfig} />;
}

export default AdminRoute;
