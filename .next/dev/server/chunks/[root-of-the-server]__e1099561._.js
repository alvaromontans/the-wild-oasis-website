module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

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
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/_lib/supabase.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase,
    "supabaseAdmin",
    ()=>supabaseAdmin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/module/index.js [app-route] (ecmascript) <locals>");
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
const supabaseAdmin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
}),
"[project]/app/_lib/data-service.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createGuest",
    ()=>createGuest,
    "getBookedDatesBycabin_id",
    ()=>getBookedDatesBycabin_id,
    "getBooking",
    ()=>getBooking,
    "getBookings",
    ()=>getBookings,
    "getCabin",
    ()=>getCabin,
    "getCabinPrice",
    ()=>getCabinPrice,
    "getCabins",
    ()=>getCabins,
    "getCountries",
    ()=>getCountries,
    "getGuest",
    ()=>getGuest,
    "getSettings",
    ()=>getSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$eachDayOfInterval$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/eachDayOfInterval.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/supabase.js [app-route] (ecmascript)");
;
;
;
async function getCabin(id) {
    if (!id) {
        throw new Error("No id provided to getCabin()");
    }
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("cabins").select("*").eq("id", id).single();
    if (error) {
        console.error(error);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return data;
}
async function getCabinPrice(id) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("cabins").select("regular_price, discount").eq("id", id).single();
    if (error) {
        console.error(error);
    }
    return data;
}
const getCabins = async function() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("cabins").select("id, name, max_capacity, regular_price, discount, image").order("name");
    if (error) {
        console.error(error);
        throw new Error("Cabins could not be loaded");
    }
    return data;
};
async function getGuest(email) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("guests").select("*").eq("email", email).single();
    // No error here! We handle the possibility of no guest in the sign in callback
    return data;
}
async function getBooking(id) {
    const { data, error, count } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("bookings").select("*").eq("id", id).single();
    if (error) {
        console.error(error);
        throw new Error("Booking could not get loaded");
    }
    return data;
}
async function getBookings(guest_id) {
    if (!guest_id) {
        throw new Error("No guest_id provided to getBookings()");
    }
    const { data, error, count } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("bookings").select("id, created_at, start_date, end_date, num_nights, num_guests, total_price, guest_id, cabin_id, cabins(name, image)").eq("guest_id", guest_id).order("start_date");
    if (error) {
        console.error(error);
        throw new Error("Bookings could not get loaded");
    }
    return data;
}
async function getBookedDatesBycabin_id(cabin_id) {
    let today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    today = today.toISOString();
    // Getting all bookings
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabase"].from("bookings").select("*").eq("cabin_id", cabin_id).or(`start_date.gte.${today},status.eq.checked-in`);
    if (error) {
        console.error(error);
        throw new Error("Bookings could not get loaded");
    }
    // Converting to actual dates to be displayed in the date picker
    const bookedDates = data.map((booking)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$eachDayOfInterval$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eachDayOfInterval"])({
            start: new Date(booking.start_date),
            end: new Date(booking.end_date)
        });
    }).flat();
    return bookedDates;
}
async function getSettings() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("settings").select("*").single();
    if (error) {
        console.error(error);
        throw new Error("Settings could not be loaded");
    }
    return data;
}
async function getCountries() {
    try {
        const res = await fetch("https://restcountries.com/v2/all?fields=name,flag");
        const countries = await res.json();
        return countries;
    } catch  {
        throw new Error("Could not fetch countries");
    }
}
async function createGuest(newGuest) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("guests").insert([
        newGuest
    ]);
    if (error) {
        console.error(error);
        throw new Error("Guest could not be created");
    }
    return data;
}
}),
"[project]/app/_lib/auth.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "auth",
    ()=>auth,
    "signIn",
    ()=>signIn,
    "signOut",
    ()=>signOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/providers/google.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@auth/core/providers/google.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/data-service.js [app-route] (ecmascript)");
;
;
;
const authConfig = {
    providers: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET
        })
    ],
    callbacks: {
        authorized ({ auth }) {
            return !!auth?.user;
        },
        async signIn ({ user }) {
            try {
                let existingGuest = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGuest"])(user.email);
                if (!existingGuest) {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createGuest"])({
                        email: user.email,
                        full_name: user.name
                    });
                    existingGuest = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGuest"])(user.email);
                }
                return true;
            } catch (e) {
                console.error("signIn error:", e);
                return false;
            }
        },
        async jwt ({ token, user }) {
            if (user) {
                const guest = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGuest"])(user.email);
                token.guestId = guest?.id;
            }
            return token;
        },
        async session ({ session }) {
            const guest = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGuest"])(session.user.email);
            session.user.guestId = guest?.id ?? null;
            return session;
        }
    },
    pages: {
        signIn: "/login"
    }
};
const { auth, signIn, signOut, handlers: { GET, POST } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(authConfig);
}),
"[project]/app/api/auth/[...nextauth]/route.js [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/auth.js [app-route] (ecmascript)");
;
}),
"[project]/app/api/auth/[...nextauth]/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GET"],
    "POST",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["POST"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$auth$2f5b2e2e2e$nextauth$5d2f$route$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/app/api/auth/[...nextauth]/route.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/auth.js [app-route] (ecmascript)");
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e1099561._.js.map