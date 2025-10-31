import React, { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle'
import Navbar from '../components/Navbar'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { forgotPassword, removeErrors, removeSuccess } from '../features/user/userSlice';
import { toast } from 'react-toastify';
import Loader from '../components/loader';
import { EmailOutlined, LockResetOutlined } from '@mui/icons-material';
import theme from '../styles/theme';

const ForgotPassword = () => {


  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, success, message } = useSelector((state) => state.user)

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(forgotPassword({ email }));
    setEmail("");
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
      toast.success(message, { position: "top-center", autoClose: 1000 });
      dispatch(removeSuccess());

    }
  }, [dispatch, success])



  return (
    <>
      <PageTitle title="Forgot Password" />
      <Navbar />
      {
        loading ? <Loader /> : (
          <div className={theme.layout.page}>
            <div className="min-h-screen flex items-center justify-center p-4">
              <div className={`${theme.components.card.elevated} ${theme.spacing.responsive.md} w-full max-w-md`}>

                <div className="space-y-6">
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
                      Forgot Password?
                    </h2>
                    <p className="text-gray-600 mt-2">Enter your email to receive a password reset link</p>
                  </div>

                  {/* Form */}
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Email Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <EmailOutlined className="w-4 h-4 inline mr-1" />
                        Email Address
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        className={theme.components.input.base}
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className={`w-full py-3 px-4 ${theme.components.button.primary}`}
                    >
                      Send Reset Link
                    </button>

                    {/* Info Box */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-xs text-blue-800 text-center">
                        Check your email inbox and spam folder for the password reset link
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )
      }
    </>
  )
}

export default ForgotPassword
