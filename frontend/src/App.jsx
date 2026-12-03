import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import ExplorePage from "./pages/ExplorePage";
import LikesPage from "./pages/LikesPage";
import PageNotFound from "./pages/404Page";
import { useAuthContext } from "./context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { authUser, loading } = useAuthContext();
  if (loading) return null;
  return authUser ? children : <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <div className="flex text-white">
      <Sidebar/>
      <div className="max-w-5xl my-5 text-white mx-auto transition-all duration-300 flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/signup' element={<SignUpPage />} />
          <Route path='/explore' element={<ProtectedRoute><ExplorePage /></ProtectedRoute>} />
          <Route path='/likes' element={<ProtectedRoute><LikesPage /></ProtectedRoute>} />
          <Route path='*' element={<PageNotFound />} />
        </Routes>
        <Toaster position="top-center"/>
      </div>
    </div>
  )
}

export default App