(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductDetailsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$singleProductSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/singleProductSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Projects/momipro/frontend/client/src/slices/cartSlice.js [app-client] (ecmascript)"); // Import addToCart
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function ProductDetailsPage() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const { id } = params;
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"])();
    const { product, status, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"])({
        "ProductDetailsPage.useSelector": (state)=>state.singleProduct
    }["ProductDetailsPage.useSelector"]);
    const [qty, setQty] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1); // State for quantity
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductDetailsPage.useEffect": ()=>{
            if (id) {
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$singleProductSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fetchProductById"])(id));
            }
        }
    }["ProductDetailsPage.useEffect"], [
        dispatch,
        id
    ]);
    const addToCartHandler = ()=>{
        dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$src$2f$slices$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToCart"])({
            productId: product._id,
            qty
        }));
    // Optionally, show a success message or redirect to cart
    };
    let content;
    if (status === 'loading') {
        content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Loading product details..."
        }, void 0, false, {
            fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
            lineNumber: 32,
            columnNumber: 15
        }, this);
    } else if (status === 'succeeded' && product) {
        content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: product.name
                }, void 0, false, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "Price: $",
                        product.price
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "Description: ",
                        product.description
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "Status: ",
                        product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                    lineNumber: 39,
                    columnNumber: 9
                }, this),
                product.countInStock > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        "Qty:",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            value: qty,
                            onChange: (e)=>setQty(Number(e.target.value)),
                            children: [
                                ...Array(product.countInStock).keys()
                            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: x + 1,
                                    children: x + 1
                                }, x + 1, false, {
                                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                                    lineNumber: 49,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                            lineNumber: 44,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                    lineNumber: 42,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: addToCartHandler,
                    disabled: product.countInStock === 0,
                    children: "Add To Cart"
                }, void 0, false, {
                    fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
            lineNumber: 35,
            columnNumber: 7
        }, this);
    } else if (status === 'failed') {
        content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: [
                "Error: ",
                error
            ]
        }, void 0, true, {
            fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
            lineNumber: 63,
            columnNumber: 15
        }, this);
    } else if (status === 'succeeded' && !product) {
        content = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Product not found."
        }, void 0, false, {
            fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
            lineNumber: 65,
            columnNumber: 15
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        children: content
    }, void 0, false, {
        fileName: "[project]/Projects/momipro/frontend/client/src/app/products/[id]/page.js",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_s(ProductDetailsPage, "XkKLy9hvun/gYESao5qXVwNa8Pk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Projects$2f$momipro$2f$frontend$2f$client$2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"]
    ];
});
_c = ProductDetailsPage;
var _c;
__turbopack_context__.k.register(_c, "ProductDetailsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Projects/momipro/frontend/client/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/Projects/momipro/frontend/client/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=Projects_momipro_frontend_client_59ad217b._.js.map