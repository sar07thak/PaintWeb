import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
import { register, removeErrors, removeSuccess } from '../features/user/userSlice';
import { Visibility, VisibilityOff, PersonAddOutlined, CloudUploadOutlined } from '@mui/icons-material';
import theme from '../styles/theme';



const Register = () => {
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    })

    const [showPassword, setShowPassword] = useState(false);

    // for Send image data to backend
    const [avatar, setAvatar] = useState("");
    // for Display image in the form
    const [avatarPreview, setAvatarpreview] = useState("/images/profile.jpeg");
    const { name, email, password } = user;

    const { success, loading, error } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();



    // Handle input changes
    const registerDataChange = (e) => {
        if (e.target.name === "avatar") {
            const file = e.target.files[0];
            if (file) {
                setAvatar(file); // Store the actual file
                setAvatarpreview(URL.createObjectURL(file)); // Create a temporary preview
            }
        } else {
            setUser({ ...user, [e.target.name]: e.target.value });
        }
    };

    //function for submitting form
    const registerSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !password) {
            toast.error("Please fill out the required fields", { autoClose: 1000 })
            return;
        }
        if (!avatar) {
            toast.error("Please select an avatar image", { autoClose: 1000 });
            return;
        }
        const myForm = new FormData();
        myForm.set("name", name);
        myForm.set("email", email);
        myForm.set("password", password);
        myForm.set("avatar", avatar);

        //dispatching register function
        dispatch(register(myForm));

    }

    //error message
    useEffect(() => {
        if (error) {
            toast.error(error, { position: "top-center", autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch, error])

    //success message 
    useEffect(() => {
        if (success) {
            toast.success("Registration Successful", { position: "top-center", autoClose: 1000 });
            dispatch(removeSuccess());
            navigate("/login")
        }
    }, [dispatch, success])




    return (
        <div className={theme.layout.page}>
            <div className="min-h-screen flex items-center justify-center p-4">
                {/* Card container */}
                <div className={`${theme.components.card.elevated} ${theme.spacing.responsive.md} w-full max-w-md`}>

                    <form className="space-y-6" onSubmit={registerSubmit} encType="multipart/form-data">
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
                                Create Account
                            </h2>
                            <p className="text-gray-600 mt-2">Join us today and start shopping</p>
                        </div>

                        {/* Avatar Upload */}
                        <div className="flex flex-col items-center gap-4">
                            <div className="relative">
                                <img
                                    src={avatarPreview}
                                    alt="Avatar Preview"
                                    className="w-24 h-24 rounded-full object-cover border-4 border-indigo-100 shadow-md"
                                />
                                <div className="absolute bottom-0 right-0 bg-indigo-600 rounded-full p-2 shadow-md">
                                    <CloudUploadOutlined className="text-white text-sm" />
                                </div>
                            </div>
                            <label
                                htmlFor="avatar-upload"
                                className="cursor-pointer bg-white py-2 px-6 border-2 border-indigo-300 rounded-lg text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-all"
                            >
                                Choose Profile Photo
                            </label>
                            <input
                                id="avatar-upload"
                                type="file"
                                name="avatar"
                                className='sr-only'
                                accept='image/*'
                                onChange={registerDataChange}
                            />
                        </div>

                        {/* Username Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                placeholder='Enter your full name'
                                name="name"
                                className={theme.components.input.base}
                                value={name}
                                onChange={registerDataChange}
                            />
                        </div>

                        {/* Email Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder='Enter your email'
                                name="email"
                                className={theme.components.input.base}
                                value={email}
                                onChange={registerDataChange}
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
                                    placeholder="Create a strong password"
                                    name="password"
                                    className={`${theme.components.input.base} pr-10`}
                                    value={password}
                                    onChange={registerDataChange}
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

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 px-4 ${loading ? "bg-gray-400 cursor-not-allowed" : theme.components.button.primary}`}
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                        {/* Sign In Link */}
                        <div className="text-center pt-4 border-t border-gray-200">
                            <p className='text-sm text-gray-600'>
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Register
