import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-surface-100 flex items-center justify-center px-5">
      <div className="card p-12 text-center max-w-sm w-full space-y-5">
        <p className="text-5xl font-black text-primary-500">404</p>
        <div>
          <h1 className="text-lg font-bold text-surface-800">Page not found</h1>
          <p className="text-xs text-surface-300 mt-1">
            The page you're looking for doesn't exist.
          </p>
        </div>
        <button onClick={() => navigate('/')} className="btn-primary">
          Back to Home
        </button>
      </div>
    </div>
  );
}
