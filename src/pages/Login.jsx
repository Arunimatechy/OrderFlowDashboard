import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const handleLogin = () => {
    dispatch(loginUser({ email: "admin@test.com" }));
  };

  useEffect(() => {
    if (isAuthenticated) {
      toast.success("Login Successful 🎉");
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex justify-center items-center h-screen">
      <button
        onClick={handleLogin}
        className="bg-indigo-600 text-white px-6 py-2 rounded"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
};

export default Login;