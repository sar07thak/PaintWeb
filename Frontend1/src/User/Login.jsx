import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { login, removeErrors, removeSuccess } from '../features/user/userSlice';
import { toast } from 'react-toastify';
import { loadCartForUser } from '../features/cart/cartSlice';
import { Visibility, VisibilityOff, LoginOutlined } from '@mui/icons-material';
import theme from '../styles/theme';

function Login() {
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const { success, loading, error, isAuthenticated } = useSelector((state) => state.user);

    const loginSubmit = (e) => {
        e.preventDefault();
        dispatch(login({ email: loginEmail, password: loginPassword }));
    };

    // Effect for handling error messages
    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 500 });
            dispatch(removeErrors());
        }
    }, [dispatch, error]);

    // Effect for handling success messages
    useEffect(() => {
        if (success) {
            toast.success("Login Successful", { position: "top-center", autoClose: 500, toastId: "login" });
            dispatch(removeSuccess());
            // Load user cart after successful login
            dispatch(loadCartForUser(JSON.parse(localStorage.getItem("user"))));
        }
    }, [dispatch, success, navigate]);

    // Effect for redirecting if the user is already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate("/");
        }
    });

    return (
        <div className={theme.layout.page}>
            <div className="min-h-screen flex items-center justify-center p-4">
                {/* Card container */}
                <div className={`${theme.components.card.elevated} ${theme.spacing.responsive.md} w-full max-w-md`}>

                    <form className="space-y-6" onSubmit={loginSubmit}>
                        {/* Header with Logo */}
                        <div className="text-center">
                            <div className="inline-flex items-center justify-center mb-4">
                                <img
                                    src="/images/logo.png"
                                    alt="Logo"
                                    className="h-20 sm:h-24 w-auto"
                                />
                            </div>
                            <h2 className={`${theme.typography.heading.h2} ${theme.gradients.textPrimary}`}>
                                Welcome Back
                            </h2>
                            <p className="text-gray-600 mt-2">Sign in to your account</p>
                        </div>

                        {/* Email Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                className={theme.components.input.base}
                                required
                            />
                        </div>

                        {/* Password Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    name="password"
                                    className={`${theme.components.input.base} pr-10`}
                                    value={loginPassword}
                                    onChange={(e) => setLoginPassword(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600 transition-colors"
                                >
                                    {showPassword ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
                                </button>
                            </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div className="flex justify-end">
                            <Link
                                to="/forgotpassword"
                                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 px-4 ${loading ? "bg-gray-400 cursor-not-allowed" : theme.components.button.primary}`}
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </button>

                        {/* Sign Up Link */}
                        <div className="text-center pt-4 border-t border-gray-200">
                            <p className="text-sm text-gray-600">
                                Don't have an account?{' '}
                                <Link
                                    to="/register"
                                    className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                    Create Account
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;