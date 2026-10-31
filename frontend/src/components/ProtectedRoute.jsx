import { Navigate, Outlet } from "react-router-dom";
import { userAtom, authLoadingAtom } from "../store/atoms/atoms";
import { useRecoilValue } from "recoil";

function ProtectedRoute() {

  const user = useRecoilValue(userAtom);
  const loading = useRecoilValue(authLoadingAtom);
  
  if (loading) {
    return <Loading/>
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  

  return <Outlet />;
}

function Loading() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-500"></div>
    </div>
  );
}

export default ProtectedRoute;