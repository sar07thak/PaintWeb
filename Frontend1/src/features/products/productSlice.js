import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "../../api/axios"


//get all product
export const getProduct = createAsyncThunk("product/getProduct", async ({keyword,page=1,category,sort}, { rejectWithValue }) => {
    try {
        // const link = keyword?`/api/v1/getproducts?name=${encodeURIComponent(keyword)}&page=${page}`:`/api/v1/getproducts?page=${page}`;
        let link="/api/v1/getproducts?page="+page;
        if(category){
            link+=`&category=${category}`;
        }
        if(keyword){
            link+=`&name=${keyword}`;
        }
        if(sort){
            link+=`&sort=${sort}`;
        }
        const { data } = await axios.get(link);
        return data;
        console.log(data);
        


    } catch (error) {
        //error.response?.data =object send by backed inside of catch block
        return rejectWithValue(error.response?.data?.message || "An error occured")
    }
})

//get trending products
export const getTrendingProducts = createAsyncThunk("product/getTrendingProducts", async (_, { rejectWithValue }) => {
    try {
        const { data } = await axios.get("/api/v1/trending");
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "An error occurred")
    }
})

//get most liked products
export const getMostLikedProducts = createAsyncThunk("product/getMostLikedProducts", async (_, { rejectWithValue }) => {
    try {
        const { data } = await axios.get("/api/v1/mostliked");
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "An error occurred")
    }
})

//get featured products
export const getFeaturedProducts = createAsyncThunk("product/getFeaturedProducts", async (_, { rejectWithValue }) => {
    try {
        const { data } = await axios.get("/api/v1/featured");
        return data;
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || "An error occurred")
    }
})

//single product detail
export const getProductDetails = createAsyncThunk("product/getProductDetails", async (id, { rejectWithValue }) => {
    try {
        const link = `/api/v1/getsingleproduct/${id}`;
        const { data } = await axios.get(link);
        console.log(data);
        
        return data;


    } catch (error) {
        //error.response?.data =object send by backed inside of catch block
        return rejectWithValue(error.response?.data?.message || "An error occured")
    }
})
//submit review
export const createReview = createAsyncThunk("product/createReview", async ({productId,comment}, { rejectWithValue }) => {
    try {
       
        const config={
            headers:{
                "Content-Type":"application/json"
            }
        }
        const { data } = await axios.put("/api/v1/createreview",{productId,comment},config);
        return data;


    } catch (error) {
        //error.response?.data =object send by backed inside of catch block
        return rejectWithValue(error.response?.data?.message || "An error occured")
    }
})


const productSlice = createSlice({
    name: 'product',
    initialState: {
        products: [],
        productCount: 0,
        loading: false,
        error: null,
        product: null,
        totalPages:0,
        limit:0,
        reviewSuccess:false,
        reviewLoading:false,
        

    },
    reducers: {
        removeErrors: (state) => {
            state.error = null
        },
        removeSuccess:(state)=>{
              state.reviewSuccess=false;
        }
    },
    //state =initialState object above here 
    extraReducers: (builder) => {
        builder.
            addCase(getProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            // in fullfilled case action.payload is the object that is return from the backend in response
            .addCase(getProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.products = action.payload.products;
                state.productCount = action.payload.productCount;
                state.limit = action.payload.limit;
                state.totalPages = action.payload.totalPages;
            })
            .addCase(getProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
                state.products=[]
            })

            //product detail

        builder.
            addCase(getProductDetails.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getProductDetails.fulfilled,(state,action)=>{
                state.loading = false;
                state.error = null;
                state.product=action.payload.product;
            })
            .addCase(getProductDetails.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload ||"Something went Wrong";
                
            })
            //createreview
             builder.
            addCase(createReview.pending, (state, action) => {
                state.reviewLoading = true;
                state.error = null;
            })
            .addCase(createReview.fulfilled,(state,action)=>{
                state.reviewLoading =false;
                state.reviewSuccess=true;
            })
            .addCase(createReview.rejected,(state,action)=>{
                state.reviewLoading = false;
                state.error = action.payload ||"Something went Wrong";
                
            })
            
            //trending products
            builder
            .addCase(getTrendingProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getTrendingProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.products = action.payload.products;
                state.productCount = action.payload.products.length;
            })
            .addCase(getTrendingProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
                state.products = [];
            })
            
            //most liked products
            builder
            .addCase(getMostLikedProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getMostLikedProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.products = action.payload.products;
                state.productCount = action.payload.products.length;
            })
            .addCase(getMostLikedProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
                state.products = [];
            })
            
            //featured products
            builder
            .addCase(getFeaturedProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getFeaturedProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.products = action.payload.products;
                state.productCount = action.payload.products.length;
            })
            .addCase(getFeaturedProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
                state.products = [];
            })
    }
})

export const { removeErrors, removeSuccess } = productSlice.actions;
export default productSlice.reducer;