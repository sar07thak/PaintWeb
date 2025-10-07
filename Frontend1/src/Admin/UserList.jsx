import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PageTitle from '../components/PageTitle';
import Footer from '../components/Footer';
import { Delete, Edit } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, fetchUsers, removeErrors, removeSuccess } from '../features/admin/adminSlice';
import { toast } from 'react-toastify';
import Loader from '../components/loader';

const UserList = () => {
    const { users, loading, deleteError, deletesuccess, error } = useSelector((state) => state.admin);
    const dispatch = useDispatch();
    console.log(users);

    //api call
    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch])

    //handling error 
    useEffect(() => {
        if (error) {
            toast.error("Failed to fetch users", { position: "top-center", autoClose: 1000 });
            dispatch(removeErrors());
        }
    }, [dispatch, error])

    const handleDelete = (userid) => {
       const confirm = window.confirm("Are you sure you want to delete this user?");
       if(confirm){
         dispatch(deleteUser(userid))
       }
    }
    
    //handle error and success
    useEffect(() => {
        if (deleteError) {
            toast.error("Failed to delete user", { autoClose: 1000 });
            dispatch(removeErrors());
        }
        if (deletesuccess) {
            toast.success("User deleted successfully", { autoClose: 1000 });
            dispatch(removeSuccess());
        }
    }, [deleteError, dispatch, deletesuccess]);

    if (loading) {
        return (
            <Loader />
        )
    }

    return (
        <>
            <Navbar />
            <PageTitle title="All Users" />

            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                            <p className="text-gray-600">View and manage all users in the system</p>
                        </div>
                        <Link 
                            to="/admin/dashboard" 
                            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition flex items-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                            </svg>
                            Back to Dashboard
                        </Link>
                    </div>
                    
                    <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                {/* Table Header */}
                                <thead className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Sl No</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Role</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Joined</th>
                                        <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {users.map((user, index) => (
                                        <tr key={user._id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                                                        <span className="text-gray-700 font-medium">
                                                            {user.name.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div>{user.name}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <div className="flex items-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                    </svg>
                                                    {user.email}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                    ${user.role === 'admin' 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : 'bg-blue-100 text-blue-800'}`}>
                                                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <div className="flex items-center space-x-3">
                                                    <Link 
                                                        to={`/admin/user/${user._id}`} 
                                                        className="p-2 text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 rounded-full transition"
                                                        title="Update Role"
                                                    >
                                                        <Edit />
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(user._id)} 
                                                        className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-full transition"
                                                        title="Delete User"
                                                    >
                                                        <Delete />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        
                        {/* Table Footer */}
                        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-500">
                                    Showing <span className="font-medium">{users.length}</span> users
                                </div>
                                <div className="text-sm text-gray-500">
                                    Admins: <span className="font-medium">
                                        {users.filter(user => user.role === 'admin').length}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default UserList;
