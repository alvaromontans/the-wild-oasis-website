(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/_components/SpinnerMini.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function SpinnerMini() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "spinner-mini"
    }, void 0, false, {
        fileName: "[project]/app/_components/SpinnerMini.js",
        lineNumber: 2,
        columnNumber: 10
    }, this);
}
_c = SpinnerMini;
const __TURBOPACK__default__export__ = SpinnerMini;
var _c;
__turbopack_context__.k.register(_c, "SpinnerMini");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/_components/DeleteReservation.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$TrashIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrashIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/@heroicons/react/24/solid/esm/TrashIcon.js [app-client] (ecmascript) <export default as TrashIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_components$2f$SpinnerMini$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_components/SpinnerMini.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function DeleteReservation({ booking_id, onDelete }) {
    _s();
    const [isPending, startTransition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"])();
    function handleDelete() {
        if (confirm("Are you sure you want to delete this reservation?")) startTransition(()=>onDelete(booking_id));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: handleDelete,
        className: "group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900",
        children: !isPending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$TrashIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrashIcon$3e$__["TrashIcon"], {
                    className: "h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors"
                }, void 0, false, {
                    fileName: "[project]/app/_components/DeleteReservation.js",
                    lineNumber: 22,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "mt-1",
                    children: "Delete"
                }, void 0, false, {
                    fileName: "[project]/app/_components/DeleteReservation.js",
                    lineNumber: 23,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "mx-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_components$2f$SpinnerMini$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/_components/DeleteReservation.js",
                lineNumber: 27,
                columnNumber: 11
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/_components/DeleteReservation.js",
            lineNumber: 26,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/_components/DeleteReservation.js",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_s(DeleteReservation, "F6rOvlKxJWx0auMIl1x3Vgc91fQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"]
    ];
});
_c = DeleteReservation;
const __TURBOPACK__default__export__ = DeleteReservation;
var _c;
__turbopack_context__.k.register(_c, "DeleteReservation");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/_components/ReservationCard.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "formatDistanceFromNow",
    ()=>formatDistanceFromNow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$PencilSquareIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PencilSquareIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/@heroicons/react/24/solid/esm/PencilSquareIcon.js [app-client] (ecmascript) <export default as PencilSquareIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/date-fns/format.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$formatDistance$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/formatDistance.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isPast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/isPast.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isToday$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/isToday.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$parseISO$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/parseISO.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_components$2f$DeleteReservation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_components/DeleteReservation.js [app-client] (ecmascript)");
;
;
;
;
;
;
const formatDistanceFromNow = (dateStr)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$formatDistance$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDistance"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$parseISO$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseISO"])(dateStr), new Date(), {
        addSuffix: true
    }).replace("about ", "");
function ReservationCard({ booking, onDelete }) {
    const { id, guest_id, start_date, end_date, num_nights, total_price, num_guests, status, created_at, cabins: { name, image } } = booking;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex border border-primary-800",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-32 aspect-square",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: image,
                    alt: `Cabin ${name}`,
                    fill: true,
                    className: "object-cover border-r border-primary-800"
                }, void 0, false, {
                    fileName: "[project]/app/_components/ReservationCard.js",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/_components/ReservationCard.js",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grow px-6 py-3 flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl font-semibold",
                                children: [
                                    num_nights,
                                    " nights in Cabin ",
                                    name
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isPast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPast"])(new Date(start_date)) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm",
                                children: "past"
                            }, void 0, false, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bg-green-800 text-green-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm",
                                children: "upcoming"
                            }, void 0, false, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 47,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/_components/ReservationCard.js",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-lg text-primary-300",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(new Date(start_date), "EEE, MMM dd yyyy"),
                            " (",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isToday$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isToday"])(new Date(start_date)) ? "Today" : formatDistanceFromNow(start_date),
                            ") — ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(new Date(end_date), "EEE, MMM dd yyyy")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/_components/ReservationCard.js",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-5 mt-auto items-baseline",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xl font-semibold text-accent-400",
                                children: [
                                    "$",
                                    total_price
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-primary-300",
                                children: "•"
                            }, void 0, false, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-lg text-primary-300",
                                children: [
                                    num_guests,
                                    " guest",
                                    num_guests > 1 && "s"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "ml-auto text-sm text-primary-400",
                                children: [
                                    "Booked ",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(new Date(created_at), "EEE, MMM dd yyyy, p")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/_components/ReservationCard.js",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/_components/ReservationCard.js",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/_components/ReservationCard.js",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col border-l border-primary-800 w-[100px]",
                children: !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$isPast$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPast"])(start_date) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/account/reservations/edit/${id}`,
                            className: "group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 border-b border-primary-800 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroicons$2f$react$2f$24$2f$solid$2f$esm$2f$PencilSquareIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PencilSquareIcon$3e$__["PencilSquareIcon"], {
                                    className: "h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors"
                                }, void 0, false, {
                                    fileName: "[project]/app/_components/ReservationCard.js",
                                    lineNumber: 80,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mt-1",
                                    children: "Edit"
                                }, void 0, false, {
                                    fileName: "[project]/app/_components/ReservationCard.js",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/_components/ReservationCard.js",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_components$2f$DeleteReservation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            booking_id: id,
                            onDelete: onDelete
                        }, void 0, false, {
                            fileName: "[project]/app/_components/ReservationCard.js",
                            lineNumber: 83,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true) : null
            }, void 0, false, {
                fileName: "[project]/app/_components/ReservationCard.js",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/_components/ReservationCard.js",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c = ReservationCard;
const __TURBOPACK__default__export__ = ReservationCard;
var _c;
__turbopack_context__.k.register(_c, "ReservationCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/_lib/data:fcc09d [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"40327819ffa025a617545c95c9b5cc503de7ff4a1e":"deleteBooking"},"app/_lib/actions.js",""] */ __turbopack_context__.s([
    "deleteBooking",
    ()=>deleteBooking
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var deleteBooking = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("40327819ffa025a617545c95c9b5cc503de7ff4a1e", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "deleteBooking"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vYWN0aW9ucy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIjtcblxuaW1wb3J0IHsgYXV0aCwgc2lnbkluLCBzaWduT3V0IH0gZnJvbSBcIi4vYXV0aFwiO1xuaW1wb3J0IHsgZ2V0Qm9va2luZ3MgfSBmcm9tIFwiLi9kYXRhLXNlcnZpY2VcIjtcbmltcG9ydCB7IHN1cGFiYXNlQWRtaW4gfSBmcm9tIFwiLi9zdXBhYmFzZVwiO1xuaW1wb3J0IHsgcmV2YWxpZGF0ZVBhdGggfSBmcm9tIFwibmV4dC9jYWNoZVwiO1xuaW1wb3J0IHsgcmVkaXJlY3QgfSBmcm9tIFwibmV4dC9uYXZpZ2F0aW9uXCI7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiB1cGRhdGVHdWVzdChmb3JtRGF0YSkge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgYXV0aCgpO1xuICBpZiAoIXNlc3Npb24pIHRocm93IG5ldyBFcnJvcihcIllvdSBtdXN0IGJlIGxvZ2dlZCBpblwiKTtcblxuICBjb25zdCBuYXRpb25hbF9JRCA9IGZvcm1EYXRhLmdldChcIm5hdGlvbmFsX0lEXCIpO1xuICBjb25zdCBbbmF0aW9uYWxpdHksIGNvdW50cnlfZmxhZ10gPSBmb3JtRGF0YS5nZXQoXCJuYXRpb25hbGl0eVwiKS5zcGxpdChcIiVcIik7XG5cbiAgaWYgKCEvXlthLXpBLVowLTldezYsMTJ9JC8udGVzdChuYXRpb25hbF9JRCkpXG4gICAgdGhyb3cgbmV3IEVycm9yKFwiUGxlYXNlIHByb3ZpZGUgYSB2YWxpZCBuYXRpb25hbCBJRFwiKTtcblxuICBjb25zdCB1cGRhdGVEYXRhID0geyBuYXRpb25hbGl0eSwgY291bnRyeV9mbGFnLCBuYXRpb25hbF9JRCB9O1xuXG4gIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlQWRtaW5cbiAgICAuZnJvbShcImd1ZXN0c1wiKVxuICAgIC51cGRhdGUodXBkYXRlRGF0YSlcbiAgICAuZXEoXCJpZFwiLCBzZXNzaW9uLnVzZXIuZ3Vlc3RJZCk7XG5cbiAgaWYgKGVycm9yKSB0aHJvdyBuZXcgRXJyb3IoXCJHdWVzdCBjb3VsZCBub3QgYmUgdXBkYXRlZFwiKTtcblxuICByZXZhbGlkYXRlUGF0aChcIi9hY2NvdW50L3Byb2ZpbGVcIik7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVCb29raW5nKGJvb2tpbmdEYXRhLCBmb3JtRGF0YSkge1xuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgYXV0aCgpO1xuICBpZiAoIXNlc3Npb24pIHRocm93IG5ldyBFcnJvcihcIllvdSBtdXN0IGJlIGxvZ2dlZCBpblwiKTtcblxuICBjb25zdCBuZXdCb29raW5nID0ge1xuICAgIC4uLmJvb2tpbmdEYXRhLFxuICAgIGd1ZXN0X2lkOiBzZXNzaW9uLnVzZXIuZ3Vlc3RfaWQsXG4gICAgbnVtX2d1ZXN0czogTnVtYmVyKGZvcm1EYXRhLmdldChcIm51bV9ndWVzdHNcIikpLFxuICAgIG9ic2VydmF0aW9uczogZm9ybURhdGEuZ2V0KFwib2JzZXJ2YXRpb25zXCIpLnNsaWNlKDAsIDEwMDApLFxuICAgIGV4dHJhc1ByaWNlOiAwLFxuICAgIHRvdGFsX3ByaWNlOiBib29raW5nRGF0YS5jYWJpblByaWNlLFxuICAgIGlzUGFpZDogZmFsc2UsXG4gICAgaGFzQnJlYWtmYXN0OiBmYWxzZSxcbiAgICBzdGF0dXM6IFwidW5jb25maXJtZWRcIixcbiAgfTtcblxuICBjb25zdCB7IGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZUFkbWluLmZyb20oXCJib29raW5nc1wiKS5pbnNlcnQoW25ld0Jvb2tpbmddKTtcblxuICBpZiAoZXJyb3IpIHRocm93IG5ldyBFcnJvcihcIkJvb2tpbmcgY291bGQgbm90IGJlIGNyZWF0ZWRcIik7XG5cbiAgcmV2YWxpZGF0ZVBhdGgoYC9jYWJpbnMvJHtib29raW5nRGF0YS5jYWJpbl9pZH1gKTtcblxuICByZWRpcmVjdChcIi9jYWJpbnMvdGhhbmt5b3VcIik7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVCb29raW5nKGJvb2tpbmdfaWQpIHtcbiAgY29uc3Qgc2Vzc2lvbiA9IGF3YWl0IGF1dGgoKTtcbiAgaWYgKCFzZXNzaW9uKSB0aHJvdyBuZXcgRXJyb3IoXCJZb3UgbXVzdCBiZSBsb2dnZWQgaW5cIik7XG5cbiAgY29uc3QgZ3Vlc3RCb29raW5ncyA9IGF3YWl0IGdldEJvb2tpbmdzKHNlc3Npb24udXNlci5ndWVzdF9pZCk7XG4gIGNvbnN0IGd1ZXN0Ym9va2luZ19pZHMgPSBndWVzdEJvb2tpbmdzLm1hcCgoYm9va2luZykgPT4gYm9va2luZy5pZCk7XG5cbiAgaWYgKCFndWVzdGJvb2tpbmdfaWRzLmluY2x1ZGVzKGJvb2tpbmdfaWQpKVxuICAgIHRocm93IG5ldyBFcnJvcihcIllvdSBhcmUgbm90IGFsbG93ZWQgdG8gZGVsZXRlIHRoaXMgYm9va2luZ1wiKTtcblxuICBjb25zdCB7IGVycm9yIH0gPSBhd2FpdCBzdXBhYmFzZUFkbWluXG4gICAgLmZyb20oXCJib29raW5nc1wiKVxuICAgIC5kZWxldGUoKVxuICAgIC5lcShcImlkXCIsIGJvb2tpbmdfaWQpO1xuXG4gIGlmIChlcnJvcikgdGhyb3cgbmV3IEVycm9yKFwiQm9va2luZyBjb3VsZCBub3QgYmUgZGVsZXRlZFwiKTtcblxuICByZXZhbGlkYXRlUGF0aChcIi9hY2NvdW50L3Jlc2VydmF0aW9uc1wiKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHVwZGF0ZUJvb2tpbmcoZm9ybURhdGEpIHtcbiAgY29uc3QgYm9va2luZ19pZCA9IE51bWJlcihmb3JtRGF0YS5nZXQoXCJib29raW5nX2lkXCIpKTtcblxuICAvLyAxKSBBdXRoZW50aWNhdGlvblxuICBjb25zdCBzZXNzaW9uID0gYXdhaXQgYXV0aCgpO1xuICBpZiAoIXNlc3Npb24pIHRocm93IG5ldyBFcnJvcihcIllvdSBtdXN0IGJlIGxvZ2dlZCBpblwiKTtcblxuICAvLyAyKSBBdXRob3JpemF0aW9uXG4gIGNvbnN0IGd1ZXN0Qm9va2luZ3MgPSBhd2FpdCBnZXRCb29raW5ncyhzZXNzaW9uLnVzZXIuZ3Vlc3RfaWQpO1xuICBjb25zdCBndWVzdGJvb2tpbmdfaWRzID0gZ3Vlc3RCb29raW5ncy5tYXAoKGJvb2tpbmcpID0+IGJvb2tpbmcuaWQpO1xuXG4gIGlmICghZ3Vlc3Rib29raW5nX2lkcy5pbmNsdWRlcyhib29raW5nX2lkKSlcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJZb3UgYXJlIG5vdCBhbGxvd2VkIHRvIHVwZGF0ZSB0aGlzIGJvb2tpbmdcIik7XG5cbiAgLy8gMykgQnVpbGRpbmcgdXBkYXRlIGRhdGFcbiAgY29uc3QgdXBkYXRlRGF0YSA9IHtcbiAgICBudW1fZ3Vlc3RzOiBOdW1iZXIoZm9ybURhdGEuZ2V0KFwibnVtX2d1ZXN0c1wiKSksXG4gICAgb2JzZXJ2YXRpb25zOiBmb3JtRGF0YS5nZXQoXCJvYnNlcnZhdGlvbnNcIikuc2xpY2UoMCwgMTAwMCksXG4gIH07XG5cbiAgLy8gNCkgTXV0YXRpb25cbiAgY29uc3QgeyBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2VBZG1pblxuICAgIC5mcm9tKFwiYm9va2luZ3NcIilcbiAgICAudXBkYXRlKHVwZGF0ZURhdGEpXG4gICAgLmVxKFwiaWRcIiwgYm9va2luZ19pZClcbiAgICAuc2VsZWN0KClcbiAgICAuc2luZ2xlKCk7XG5cbiAgLy8gNSkgRXJyb3IgaGFuZGxpbmdcbiAgaWYgKGVycm9yKSB0aHJvdyBuZXcgRXJyb3IoXCJCb29raW5nIGNvdWxkIG5vdCBiZSB1cGRhdGVkXCIpO1xuXG4gIC8vIDYpIFJldmFsaWRhdGlvblxuICByZXZhbGlkYXRlUGF0aChgL2FjY291bnQvcmVzZXJ2YXRpb25zL2VkaXQvJHtib29raW5nX2lkfWApO1xuICByZXZhbGlkYXRlUGF0aChcIi9hY2NvdW50L3Jlc2VydmF0aW9uc1wiKTtcblxuICAvLyA3KSBSZWRpcmVjdGluZ1xuICByZWRpcmVjdChcIi9hY2NvdW50L3Jlc2VydmF0aW9uc1wiKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNpZ25JbkFjdGlvbigpIHtcbiAgYXdhaXQgc2lnbkluKFwiZ29vZ2xlXCIsIHsgcmVkaXJlY3RUbzogXCIvYWNjb3VudFwiIH0pO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2lnbk91dEFjdGlvbigpIHtcbiAgYXdhaXQgc2lnbk91dCh7IHJlZGlyZWN0VG86IFwiL1wiIH0pO1xufVxuIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiIwUkF1RHNCIn0=
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/_components/ReservationList.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_components$2f$ReservationCard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_components/ReservationCard.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$3a$fcc09d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/app/_lib/data:fcc09d [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ReservationList({ bookings }) {
    _s();
    const [optimisticBookings, optimisticDelete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOptimistic"])(bookings, {
        "ReservationList.useOptimistic": (curBookings, booking_id)=>{
            return curBookings.filter({
                "ReservationList.useOptimistic": (booking)=>booking.id !== booking_id
            }["ReservationList.useOptimistic"]);
        }
    }["ReservationList.useOptimistic"]);
    async function handleDelete(booking_id) {
        optimisticDelete(booking_id);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$3a$fcc09d__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["deleteBooking"])(booking_id);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "space-y-6",
        children: optimisticBookings.map((booking)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_components$2f$ReservationCard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                booking: booking,
                onDelete: handleDelete
            }, booking.id, false, {
                fileName: "[project]/app/_components/ReservationList.js",
                lineNumber: 24,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/_components/ReservationList.js",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(ReservationList, "+HeD6gbyhj38MNJPRFvIVGtLRVk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useOptimistic"]
    ];
});
_c = ReservationList;
const __TURBOPACK__default__export__ = ReservationList;
var _c;
__turbopack_context__.k.register(_c, "ReservationList");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_68e49e16._.js.map