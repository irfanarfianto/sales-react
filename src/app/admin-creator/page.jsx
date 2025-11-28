import ContentCreatorDashboard from '../../views/ContentCreatorDashboard';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function Page() {
  return (
    <ProtectedRoute>
      <ContentCreatorDashboard />
    </ProtectedRoute>
  );
}
