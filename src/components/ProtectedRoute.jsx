import { Navigate } from 'react-router-dom';
import { authClient } from '../utils/authClient';

export default function ProtectedRoute({ children }) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending && !session?.user) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <p className="muted">Checking session...</p>
      </div>
    );
  }

  if (!session?.user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
