(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Projects/momipro/frontend/client/src/slices/productSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchProducts",
    ()=>fetchProducts,
    "productSlice",
    ()=>productSlice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
;
const initialState = {
    products: [],
    page: 1,
    pages: 1,
    status: 'idle',
    error: null
};
const fetchProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('products/fetchProducts', async (pageNumber = '')=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/api/products?pageNumber=${pageNumber}`);
    return data;
});
const productSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/momipro/frontend/client/src/slices/singleProductSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "fetchProductById",
    ()=>fetchProductById,
    "singleProductSlice",
    ()=>singleProductSlice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
;
const initialState = {
    product: null,
    status: 'idle',
    error: null
};
const fetchProductById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('singleProduct/fetchProductById', async (productId)=>{
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(`/api/products/${productId}`);
    return data;
});
const singleProductSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/momipro/frontend/client/src/slices/cartSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCart",
    ()=>addToCart,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getCart",
    ()=>getCart,
    "removeFromCart",
    ()=>removeFromCart,
    "updateCartItemQuantity",
    ()=>updateCartItemQuantity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
;
;
const initialState = {
    cartItems: [],
    status: 'idle',
    error: null
};
const getCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/getCart', async (_, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get('/api/cart', config);
    return data.cartItems;
});
const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/addToCart', async ({ productId, qty }, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].post('/api/cart', {
        productId,
        qty
    }, config);
    return data.cartItems;
});
const removeFromCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/removeFromCart', async (productId, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].delete(`/api/cart/${productId}`, config);
    // After deletion, refetch cart to ensure consistency
    return getState().cart.cartItems.filter((item)=>item.product !== productId);
});
const updateCartItemQuantity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('cart/updateCartItemQuantity', async ({ productId, qty }, { getState })=>{
    const { userLogin: { userInfo } } = getState();
    const config = {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${userInfo.token}`
        }
    };
    const { data } = await __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].put(`/api/cart/${productId}`, {
        qty
    }, config);
    return data.cartItems;
});
const cartSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'cart',
    initialState,
    reducers: {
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
const __TURBOPACK__default__export__ = cartSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/momipro/frontend/client/src/store.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$productSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/productSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$singleProductSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/singleProductSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/cartSlice.js [app-client] (ecmascript)");
;
;
;
;
const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
    reducer: {
        products: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$productSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        singleProduct: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$singleProductSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        cart: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    },
    middleware: (getDefaultMiddleware)=>getDefaultMiddleware(),
    devTools: ("TURBOPACK compile-time value", "development") !== 'production'
});
const __TURBOPACK__default__export__ = store;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/momipro/frontend/client/src/app/components/ReduxProvider.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ReduxProvider",
    ()=>ReduxProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/store.js [app-client] (ecmascript)");
'use client';
;
;
;
function ReduxProvider({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        children: children
    }, void 0, false, {
        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/ReduxProvider.js",
        lineNumber: 7,
        columnNumber: 10
    }, this);
}
_c = ReduxProvider;
var _c;
__turbopack_context__.k.register(_c, "ReduxProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/momipro/frontend/client/src/app/components/Header.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Header() {
    _s();
    const { cartItems } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "Header.useSelector": (state)=>state.cart
    }["Header.useSelector"]);
    const cartCount = cartItems.reduce((acc, item)=>acc + item.qty, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "bg-gray-800 text-white p-4 flex justify-between items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-xl font-bold",
                    children: "MomiPro"
                }, void 0, false, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                    lineNumber: 14,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                lineNumber: 13,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "flex space-x-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/cart",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hover:text-gray-300",
                                children: [
                                    "Cart (",
                                    cartCount,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                                lineNumber: 20,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                            lineNumber: 19,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                        lineNumber: 18,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Projects/momipro/frontend/client/src/app/components/Header.js",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_s(Header, "e2rm7YZReCRDqPbiBJ9f14rjZ3g=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"]
    ];
});
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Projects_momipro_frontend_client_src_c4c1e7cd._.js.map