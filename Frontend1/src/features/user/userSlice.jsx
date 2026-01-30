import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit";
import axios from "../../api/axios";


//register api
export const register = createAsyncThunk("user/register", async (userData, { rejectWithValue }) => {
    try {

        const config = {
            headers: {
                "Content-Type": "multipart/form-data"
            },
            withCredentials: true
        }
        const { data } = await axios.post('/api/v1/register', userData, config);
        return data;

    }
    catch (error) {

        return rejectWithValue(error.response?.data || "Registration failed. Please try again later ")

    }
}
)

//login api

export const login = createAsyncThunk("user/login", async ({ email, password }, { rejectWithValue }) => {

    try {

        const config = {
            headers: {
                "Content-Type": "application/json"
            },
            withCredentials: true
        }
        const { data } = await axios.post('/api/v1/login', { email, password }, config);
        return data;


    } catch (error) {

        return rejectWithValue(error.response?.data || "Login failed. Please try again later ")

    }

})
//load user
export const loadUser = createAsyncThunk("user/loaduser", async (_, { rejectWithValue }) => {

    try {
        const { data } = await axios.get("/api/v1/fetchprofile", { withCredentials: true });
        return data;
    } catch (error) {

        return rejectWithValue(error.response?.data || "Failed to load user profile. Try again")

    }


})
//logout
export const logout = createAsyncThunk("user/logout", async (_, { rejectWithValue }) => {

    try {
        const { data } = await axios.post("/api/v1/logout", {}, { withCredentials: true });
        return data;
    } catch (error) {

        return rejectWithValue(error.response?.data || "Failed to logout. Try again")

    }


})
//update profile
export const updateProfile = createAsyncThunk("user/updateprofile", async (userData, { rejectWithValue }) => {

    try {
        const { data } = await axios.put("/api/v1/updateprofile", userData, { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true });
        return data;
    } catch (error) {

        return rejectWithValue(error.response?.data || "Failed to Update profile. Try again")

    }


})

//update password
export const updatePassword = createAsyncThunk("user/updatePassword", async (userData, { rejectWithValue }) => {

    try {
        const { data } = await axios.put("/api/v1/updatepassword", userData, { headers: { "Content-Type": "application/json" }, withCredentials: true });
        return data;
    } catch (error) {

        return rejectWithValue(error.response?.data || "Failed to Update password. Try again")

    }


})
//forgot password
export const forgotPassword = createAsyncThunk("user/forgotPassword", async ({ email }, { rejectWithValue }) => {
    try {
        const { data } = await axios.post("/api/v1/requestresetpassword", { email }, { headers: { "Content-Type": "application/json" }, withCredentials: true });
        return data;
    } catch (error) {

        return rejectWithValue(error.response?.data || "Failed to sent email. Try again")

    }


})
//reset password
export const resetPassword = createAsyncThunk("user/resetPassword", async ({ token, userData }, { rejectWithValue }) => {
    try {
        const { data } = await axios.post(`/api/v1/reset/${token}`, userData, { headers: { "Content-Type": "application/json" }, withCredentials: true });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Failed to reset password. Try again")

    }


})

// Get saved addresses
export const getSavedAddresses = createAsyncThunk("user/getSavedAddresses", async (_, { rejectWithValue }) => {
    try {
        const { data } = await axios.get("/api/v1/addresses", { withCredentials: true });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Failed to fetch addresses");
    }
});

// Add new address
export const addAddress = createAsyncThunk("user/addAddress", async (addressData, { rejectWithValue }) => {
    try {
        const { data } = await axios.post("/api/v1/address", addressData, {
            headers: { "Content-Type": "application/json" },
            withCredentials: true
        });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Failed to add address");
    }
});

// Delete address
export const deleteAddress = createAsyncThunk("user/deleteAddress", async (addressId, { rejectWithValue }) => {
    try {
        const { data } = await axios.delete(`/api/v1/address/${addressId}`, { withCredentials: true });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Failed to delete address");
    }
});

// Set default address
export const setDefaultAddress = createAsyncThunk("user/setDefaultAddress", async (addressId, { rejectWithValue }) => {
    try {
        const { data } = await axios.put(`/api/v1/address/${addressId}/default`, {}, { withCredentials: true });
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data || "Failed to set default address");
    }
})



const userSlice = createSlice({
    name: "user",
    initialState: {
        user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null,
        loading: false,
        error: null,
        success: false,
        isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
        message: null,
        updateSuccess:null,
        savedAddresses: [],
        addressLoading: false,
        addressError: null,
    },
    reducers: {
        removeErrors: (state) => {
            state.error = null;
        },
        removeSuccess: (state) => {
            state.success = null;
        },
        removeupdateSuccess: (state) => {
            state.updateSuccess = null;
        },
    },
    extraReducers: (builder) => {
        //register cases
        builder.
            addCase(register.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = action.payload?.success;
                state.user = action.payload?.user || null;
                state.isAuthenticated = Boolean(action.payload?.user);
                //store user in local storage
                localStorage.setItem("user", JSON.stringify(state.user));
                localStorage.setItem("isAuthenticated", JSON.stringify(state.isAuthenticated));

            })
            .addCase(register.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Registration failed. Please try again later";
                state.user = null;
                state.isAuthenticated = false;
            })
        //login cases
        builder.
            addCase(login.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = action.payload?.success;
                state.user = action.payload?.user || null;
                state.isAuthenticated = Boolean(action.payload?.user);
                //store user in local storage
                localStorage.setItem("user", JSON.stringify(state.user));
                localStorage.setItem("isAuthenticated", JSON.stringify(state.isAuthenticated));

            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Login failed. Please try again later";
                state.user = null;
                state.isAuthenticated = false;
            })
        //load user

        builder.
            addCase(loadUser.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loadUser.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = action.payload?.success;
                state.user = action.payload?.user || null;
                state.isAuthenticated = Boolean(action.payload?.user);
                //store user in local storage
                localStorage.setItem("user", JSON.stringify(state.user));
                localStorage.setItem("isAuthenticated", JSON.stringify(state.isAuthenticated));

            })
            .addCase(loadUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load user profile. Try again";
                state.user = null;
                state.isAuthenticated = false;

                if (action.payload?.statusCode === 401) {
                    state.user = null;
                    state.isAuthenticated = false;
                    localStorage.removeItem("user");
                    localStorage.removeItem("isAuthenticated");
                }
            })
        //logout
        builder.
            addCase(logout.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(logout.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = action.payload?.success;
                state.user = null;
                state.isAuthenticated = false;
                
                localStorage.removeItem("user");
                localStorage.removeItem("isAuthenticated");



            })
            .addCase(logout.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load user profile. Try again"


            })
        //update profile
        builder.
            addCase(updateProfile.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.updateSuccess = action.payload?.success;
                state.user = action.payload?.user || null;
                state.message = action.payload?.message;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to load user profile. Try again";
            })
        //update password
        builder.
            addCase(updatePassword.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updatePassword.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.updateSuccess= action.payload?.success;
                state.message = action.payload?.message;


            })
            .addCase(updatePassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to Update Password. Try again";
            })
        //forgot password
        builder.
            addCase(forgotPassword.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(forgotPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = action.payload?.success;
                state.message = action.payload?.message;


            })
            .addCase(forgotPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Email sent Failed";
            })
        //reset password
        builder.
            addCase(resetPassword.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(resetPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = action.payload?.success;
                state.user = null;
                state.isAuthenticated = false;

            })
            .addCase(resetPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to reset password";

            })
        // Get saved addresses
        builder
            .addCase(getSavedAddresses.pending, (state) => {
                state.addressLoading = true;
                state.addressError = null;
            })
            .addCase(getSavedAddresses.fulfilled, (state, action) => {
                state.addressLoading = false;
                state.savedAddresses = action.payload?.addresses || [];
            })
            .addCase(getSavedAddresses.rejected, (state, action) => {
                state.addressLoading = false;
                state.addressError = action.payload?.message;
            })
        // Add address
        builder
            .addCase(addAddress.pending, (state) => {
                state.addressLoading = true;
                state.addressError = null;
            })
            .addCase(addAddress.fulfilled, (state, action) => {
                state.addressLoading = false;
                state.savedAddresses = action.payload?.addresses || [];
            })
            .addCase(addAddress.rejected, (state, action) => {
                state.addressLoading = false;
                state.addressError = action.payload?.message;
            })
        // Delete address
        builder
            .addCase(deleteAddress.pending, (state) => {
                state.addressLoading = true;
            })
            .addCase(deleteAddress.fulfilled, (state, action) => {
                state.addressLoading = false;
                state.savedAddresses = action.payload?.addresses || [];
            })
            .addCase(deleteAddress.rejected, (state, action) => {
                state.addressLoading = false;
                state.addressError = action.payload?.message;
            })
        // Set default address
        builder
            .addCase(setDefaultAddress.fulfilled, (state, action) => {
                state.savedAddresses = action.payload?.addresses || [];
            })
    }
})

export const { removeErrors, removeSuccess, clearStatus,removeupdateSuccess } = userSlice.actions;
export default userSlice.reducer;