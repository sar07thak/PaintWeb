import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import { useNavigate, useParams } from 'react-router-dom';
import { removeErrors, removeSuccess, resetPassword } from '../features/user/userSlice';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { LockResetOutlined, Visibility, VisibilityOff } from '@mui/icons-material';
import theme from '../styles/theme';

const ResetPassword = () => {

    const [password,setpassword]=useState("");
    const [confirmPassword,setConfirmPassword]=useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { loading, error, success, message } = useSelector((state) => state.user)
    const {token}=useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    

    const handleSubmit=(e)=>{
                e.preventDefault();
                const data={
                  password:password,
                  confirmPassword:confirmPassword
                }
                
                dispatch(resetPassword({token:token,userData:data}))
                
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
          toast.success("Password reset successful", { position: "top-center", autoClose: 1000 });
          dispatch(removeSuccess());
          navigate("/login");
        }
      }, [dispatch, success])
    


  return (
  <>
      <PageTitle title="Reset Password" />
      <Navbar />
      <div className={theme.layout.page}>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className={`${theme.components.card.elevated} ${theme.spacing.responsive.md} w-full max-w-md`}>

            <div className="space-y-6">
              {/* Header with Icon */}
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-full mb-4">
                  <LockResetOutlined className="text-white text-3xl" />
                </div>
                <h2 className={`${theme.typography.heading.h2} ${theme.gradients.textPrimary}`}>
                  Reset Password
                </h2>
                <p className="text-gray-600 mt-2">Create a new strong password for your account</p>
              </div>

              {/* Form */}
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* New Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      className={`${theme.components.input.base} pr-10`}
                      placeholder="Enter new password"
                      value={password}
                      onChange={(e) => setpassword(e.target.value)}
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

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      className={`${theme.components.input.base} pr-10`}
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-indigo-600 transition-colors"
                    >
                      {showConfirmPassword ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 px-4 ${loading ? "bg-gray-400 cursor-not-allowed" : theme.components.button.primary}`}
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </button>

                {/* Password Requirements */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-xs font-semibold text-blue-900 mb-2">Password Requirements:</p>
                  <ul className="text-xs text-blue-800 space-y-1 list-disc list-inside">
                    <li>At least 8 characters long</li>
                    <li>Must match confirmation password</li>
                  </ul>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
  </>
  )
}

export default ResetPassword
