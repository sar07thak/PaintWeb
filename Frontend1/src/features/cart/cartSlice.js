import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../../api/axios";


//get all product
export const addItemsToCart = createAsyncThunk("cart/addItemsToCart", async ({ id, quantity, variantId, size }, { rejectWithValue }) => {
    try {

        const { data } = await axios.get(`/api/v1/getsingleproduct/${id}`)

        // Find the specific variant if variantId is provided
        let selectedVariant = null;
        if (variantId && data.product.variants) {
            selectedVariant = data.product.variants.find(v => v._id === variantId);
        }

        // Use variant-specific data if available, otherwise use base product data
        const itemPrice = selectedVariant ? selectedVariant.price : data.product.price;
        const itemStock = selectedVariant ? selectedVariant.stock : data.product.stock;
        const itemSize = selectedVariant ? selectedVariant.size : null;
        const itemColor = selectedVariant ? selectedVariant.color : null;

        return {
            product_id: data.product._id,
            variantId: variantId || null,
            name: data.product.name,
            price: itemPrice,
            image: data.product.image[0].url,
            stock: itemStock,
            quantity: quantity,
            size: itemSize,
            color: itemColor,
            category: data.product.category
        }
    } catch (error) {
        //error.response?.data =object send by backed inside of catch block
        return rejectWithValue(error.response?.data?.message || "An error occured")
    }
})

// Get logged-in user from localStorage
const user = JSON.parse(localStorage.getItem("user")) || {};
const userId = user._id || "guest";


const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: JSON.parse(localStorage.getItem(`cartItems_${userId}`)) || [],
        loading: false,
        error: null,
        success: false,
        message: null,
        removingId: null,
        shippingInfo: JSON.parse(localStorage.getItem("shippingInfo")) || {}
    },
    reducers: {
        removeErrors: (state) => {
            state.error = null;
        },
        removeMessage: (state) => {
            state.message = null;
        },
        removeItemFromCart: (state, action) => {
            // action.payload can be either a product_id string or an object {product_id, variantId}
            const payload = action.payload;
            state.removingId = typeof payload === 'string' ? payload : payload.product_id;

            if (typeof payload === 'object' && payload.variantId !== undefined) {
                // Remove specific variant
                state.cartItems = state.cartItems.filter((item) =>
                    !(item.product_id === payload.product_id && (item.variantId || null) === (payload.variantId || null))
                );
            } else {
                // Remove by product_id only (backward compatibility)
                state.cartItems = state.cartItems.filter((item) => item.product_id != state.removingId);
            }

            // Save cart per user directly
            const user = JSON.parse(localStorage.getItem("user")) || {};
            const userId = user._id || "guest";
            localStorage.setItem(`cartItems_${userId}`, JSON.stringify(state.cartItems));

            state.removingId = null;
        },
        saveshippingInfo: (state, action) => {
            state.shippingInfo = action.payload
            localStorage.setItem("shippingInfo", JSON.stringify(state.shippingInfo))
        },
        clearCart: (state) => {
            state.cartItems = [];
            localStorage.removeItem(`cartItems_${userId}`);
            localStorage.removeItem("shippingInfo");
        },
        // ← New reducer to load cart for a user
        loadCartForUser: (state, action) => {
            const userId = action.payload._id || "guest";
            state.cartItems = JSON.parse(localStorage.getItem(`cartItems_${userId}`)) || [];
        }

    },
    extraReducers: (builder) => {
        builder
            .addCase(addItemsToCart.pending, (state, action) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addItemsToCart.fulfilled, (state, action) => {
                const item = action.payload;
                console.log(item);

                // Check for existing item by both product_id and variantId
                // This allows same product with different variants to be separate cart items
                const existingItem = state.cartItems.find((i) =>
                    i.product_id === item.product_id &&
                    (i.variantId || null) === (item.variantId || null)
                );

                if (existingItem) {
                    // Update existing item
                    existingItem.quantity = item.quantity;
                    existingItem.price = item.price; // Update price in case it changed
                    existingItem.stock = item.stock; // Update stock
                    const variantInfo = item.size ? ` (${item.size})` : '';
                    state.message = `Updated ${item.name}${variantInfo} quantity in the cart`
                }
                else {
                    // Add new item
                    state.cartItems.push(item);
                    const variantInfo = item.size ? ` (${item.size})` : '';
                    state.message = `${item.name}${variantInfo} is added to cart successfully`
                }
                state.loading = false;
                state.error = null;
                state.success = true;
                //    localStorage.setItem("cartItems",JSON.stringify(state.cartItems));
                const user = JSON.parse(localStorage.getItem("user")) || {};
                const userId = user._id || "guest";
                localStorage.setItem(`cartItems_${userId}`, JSON.stringify(state.cartItems));

            })
            .addCase(addItemsToCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload.message || "Error occured during add item to cart"
            })

    }
})
export const { removeErrors, removeMessage, clearCart, removeItemFromCart, saveshippingInfo,loadCartForUser } = cartSlice.actions;
export default cartSlice.reducer;