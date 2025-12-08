module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/Projects/momipro/frontend/client/src/slices/productSlice.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchProducts",
    ()=>fetchProducts,
    "productSlice",
    ()=>productSlice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
;
const initialState = {
    products: [],
    page: 1,
    pages: 1,
    status: 'idle',
    error: null
};
const fetchProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('products/fetchProducts', async (pageNumber = '')=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/products?pageNumber=${pageNumber}`);
    return data;
});
const productSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers (builder) {
        builder.addCase(fetchProducts.pending, (state, action)=>{
            state.status = 'loading';
        }).addCase(fetchProducts.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.products = action.payload.products;
            state.page = action.payload.page;
            state.pages = action.payload.pages;
        }).addCase(fetchProducts.rejected, (state, action)=>{
            state.status = 'failed';
            state.error = action.error.message;
        });
    }
});
const __TURBOPACK__default__export__ = productSlice.reducer;
}),
"[project]/Projects/momipro/frontend/client/src/slices/singleProductSlice.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchProductById",
    ()=>fetchProductById,
    "singleProductSlice",
    ()=>singleProductSlice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
;
const initialState = {
    product: null,
    status: 'idle',
    error: null
};
const fetchProductById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('singleProduct/fetchProductById', async (productId)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/products/${productId}`);
    return data;
});
const singleProductSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'singleProduct',
    initialState,
    reducers: {},
    extraReducers (builder) {
        builder.addCase(fetchProductById.pending, (state)=>{
            state.status = 'loading';
        }).addCase(fetchProductById.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.product = action.payload;
        }).addCase(fetchProductById.rejected, (state, action)=>{
            state.status = 'failed';
            state.error = action.error.message;
        });
    }
});
const __TURBOPACK__default__export__ = singleProductSlice.reducer;
}),
"[project]/Projects/momipro/frontend/client/src/slices/cartSlice.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCart",
    ()=>addToCart,
    "cartReset",
    ()=>cartReset,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getCart",
    ()=>getCart,
    "removeFromCart",
    ()=>removeFromCart,
    "updateCartItemQuantity",
    ()=>updateCartItemQuantity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
;
const initialState = {
    cartItems: [],
    status: 'idle',
    error: null
};
const getCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/getCart', async (_, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get('/api/cart', config);
    return data.cartItems;
});
const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/addToCart', async ({ productId, qty }, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/cart', {
        productId,
        qty
    }, config);
    return data.cartItems;
});
const removeFromCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/removeFromCart', async (productId, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].delete(`/api/cart/${productId}`, config);
    // After deletion, refetch cart to ensure consistency
    return getState().cart.cartItems.filter((item)=>(item.product && item.product._id ? item.product._id : item.product) !== productId);
});
const updateCartItemQuantity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/updateCartItemQuantity', async ({ productId, qty }, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/cart/${productId}`, {
        qty
    }, config);
    return data.cartItems;
});
const cartSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'cart',
    initialState,
    reducers: {
        cartReset: (state)=>{
            state.cartItems = [];
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers (builder) {
        builder.addCase(getCart.pending, (state)=>{
            state.status = 'loading';
        }).addCase(getCart.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.cartItems = action.payload;
        }).addCase(getCart.rejected, (state, action)=>{
            state.status = 'failed';
            state.error = action.error.message;
        }).addCase(addToCart.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.cartItems = action.payload;
        }).addCase(removeFromCart.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.cartItems = action.payload;
        }).addCase(updateCartItemQuantity.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.cartItems = action.payload;
        });
    }
});
const { cartReset } = cartSlice.actions;
const __TURBOPACK__default__export__ = cartSlice.reducer;
}),
"[project]/Projects/momipro/frontend/client/src/slices/userSlice.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "login",
    ()=>login,
    "logout",
    ()=>logout,
    "register",
    ()=>register,
    "resetUserStatus",
    ()=>resetUserStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
;
// Get user info from localStorage if it exists
const userInfoFromStorage = ("TURBOPACK compile-time value", "undefined") !== 'undefined' && localStorage.getItem('userInfo') ? "TURBOPACK unreachable" : null;
const initialState = {
    userInfo: userInfoFromStorage,
    status: 'idle',
    error: null
};
const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('user/login', async ({ email, password }, { rejectWithValue })=>{
    try {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/users/login', {
            email,
            password
        }, config);
        localStorage.setItem('userInfo', JSON.stringify(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});
const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('user/register', async ({ name, email, password }, { rejectWithValue })=>{
    try {
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post('/api/users', {
            name,
            email,
            password
        }, config);
        localStorage.setItem('userInfo', JSON.stringify(data));
        return data;
    } catch (error) {
        return rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});
const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('user/logout', async ()=>{
    localStorage.removeItem('userInfo');
    // Optionally, you might want to call a backend logout API here
    return null;
});
const userSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'user',
    initialState,
    reducers: {
        resetUserStatus: (state)=>{
            state.status = 'idle';
            state.error = null;
        }
    },
    extraReducers (builder) {
        builder.addCase(login.pending, (state)=>{
            state.status = 'loading';
        }).addCase(login.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.userInfo = action.payload;
        }).addCase(login.rejected, (state, action)=>{
            state.status = 'failed';
            state.error = action.payload;
        }).addCase(register.pending, (state)=>{
            state.status = 'loading';
        }).addCase(register.fulfilled, (state, action)=>{
            state.status = 'succeeded';
            state.userInfo = action.payload;
        }).addCase(register.rejected, (state, action)=>{
            state.status = 'failed';
            state.error = action.payload;
        }).addCase(logout.fulfilled, (state)=>{
            state.status = 'idle';
            state.userInfo = null;
        });
    }
});
const { resetUserStatus } = userSlice.actions;
const __TURBOPACK__default__export__ = userSlice.reducer;
}),
"[project]/Projects/momipro/frontend/client/src/slices/orderSlice.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createOrder",
    ()=>createOrder,
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchOrderDetails",
    ()=>fetchOrderDetails,
    "orderCreateReset",
    ()=>orderCreateReset,
    "orderPayReset",
    ()=>orderPayReset,
    "payOrder",
    ()=>payOrder
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-ssr] (ecmascript)");
;
;
const initialState = {
    order: null,
    orderDetails: null,
    success: false,
    loading: false,
    error: null,
    loadingPay: false,
    successPay: false,
    errorPay: null
};
const createOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('order/createOrder', async (orderData, { getState, rejectWithValue })=>{
    try {
        const { userLogin: { userInfo } } = getState();
        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userInfo.token}`
            }
        };
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].post(`/api/orders`, orderData, config);
        return data;
    } catch (error) {
        return rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});
const fetchOrderDetails = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('order/fetchOrderDetails', async (id, { getState, rejectWithValue })=>{
    try {
        const { userLogin: { userInfo } } = getState();
        const config = {
            headers: {
                Authorization: `Bearer ${userInfo.token}`
            }
        };
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].get(`/api/orders/${id}`, config);
        return data;
    } catch (error) {
        return rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});
const payOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('order/payOrder', async ({ orderId, paymentResult }, { getState, rejectWithValue })=>{
    try {
        const { userLogin: { userInfo } } = getState();
        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userInfo.token}`
            }
        };
        const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].put(`/api/orders/${orderId}/pay`, paymentResult, config);
        return data;
    } catch (error) {
        return rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});
const orderSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'order',
    initialState,
    reducers: {
        orderCreateReset: (state)=>{
            state.order = null;
            state.success = false;
            state.loading = false;
            state.error = null;
        },
        orderPayReset: (state)=>{
            state.loadingPay = false;
            state.successPay = false;
            state.errorPay = null;
        }
    },
    extraReducers (builder) {
        builder.addCase(createOrder.pending, (state)=>{
            state.loading = true;
        }).addCase(createOrder.fulfilled, (state, action)=>{
            state.loading = false;
            state.success = true;
            state.order = action.payload;
        }).addCase(createOrder.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        }).addCase(fetchOrderDetails.pending, (state)=>{
            state.loading = true;
        }).addCase(fetchOrderDetails.fulfilled, (state, action)=>{
            state.loading = false;
            state.orderDetails = action.payload;
        }).addCase(fetchOrderDetails.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        }).addCase(payOrder.pending, (state)=>{
            state.loadingPay = true;
        }).addCase(payOrder.fulfilled, (state, action)=>{
            state.loadingPay = false;
            state.successPay = true;
        }).addCase(payOrder.rejected, (state, action)=>{
            state.loadingPay = false;
            state.errorPay = action.payload;
        });
    }
});
const { orderCreateReset, orderPayReset } = orderSlice.actions;
const __TURBOPACK__default__export__ = orderSlice.reducer;
}),
"[project]/Projects/momipro/frontend/client/src/store.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$productSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/productSlice.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$singleProductSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/singleProductSlice.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$cartSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/cartSlice.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$userSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/userSlice.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$orderSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/orderSlice.js [app-ssr] (ecmascript)");
;
;
;
;
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        products: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$productSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        singleProduct: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$singleProductSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        cart: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$cartSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        userLogin: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$userSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        orderCreate: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$orderSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
    },
    middleware: (getDefaultMiddleware)=>getDefaultMiddleware(),
    devTools: ("TURBOPACK compile-time value", "development") !== 'production'
});
const __TURBOPACK__default__export__ = store;
}),
"[project]/Projects/momipro/frontend/client/src/app/components/ReduxProvider.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReduxProvider",
    ()=>ReduxProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/store.js [app-ssr] (ecmascript)");
'use client';
;
;
;
function ReduxProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
        children: children
    }, void 0, false, {
        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/ReduxProvider.js",
        lineNumber: 7,
        columnNumber: 10
    }, this);
}
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Projects/momipro/frontend/client/src/app/components/Header.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/react-redux/dist/react-redux.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$userSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/userSlice.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)"); // Import useEffect and useState
'use client';
;
;
;
;
;
;
function Header() {
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDispatch"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isMounted, setIsMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false); // State for mounted status
    const { cartItems } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"])((state)=>state.cart);
    const { userInfo } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSelector"])((state)=>state.userLogin); // Access userLogin state
    const cartCount = cartItems.reduce((acc, item)=>acc + item.qty, 0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setIsMounted(true); // Set mounted to true after client-side hydration
    }, []);
    const logoutHandler = ()=>{
        dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$userSlice$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["logout"])());
        router.push('/login'); // Redirect to login page after logout
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "bg-gray-800 text-white p-4 flex justify-between items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xl font-bold",
                    children: "MomiPro"
                }, void 0, false, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                    lineNumber: 32,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "flex space-x-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/cart",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hover:text-gray-300",
                                    children: [
                                        "Cart (",
                                        cartCount,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                    lineNumber: 38,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                lineNumber: 37,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this),
                        isMounted && (userInfo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white",
                                        children: [
                                            "Welcome, ",
                                            userInfo.name
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                        lineNumber: 45,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                    lineNumber: 44,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: logoutHandler,
                                        className: "hover:text-gray-300",
                                        children: "Logout"
                                    }, void 0, false, {
                                        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                        lineNumber: 48,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                    lineNumber: 47,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/login",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hover:text-gray-300",
                                    children: "Login"
                                }, void 0, false, {
                                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                    lineNumber: 56,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                lineNumber: 55,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                            lineNumber: 54,
                            columnNumber: 15
                        }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                    lineNumber: 35,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__80682010._.js.map