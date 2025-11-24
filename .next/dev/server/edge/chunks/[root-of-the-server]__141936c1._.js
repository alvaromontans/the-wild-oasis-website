(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__141936c1._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/app/_lib/supabase.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabase",
    ()=>supabase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/module/index.js [middleware-edge] (ecmascript) <locals>");
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$module$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
}),
"[project]/app/_lib/data-service.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createGuest",
    ()=>createGuest,
    "getBookedDatesByCabinId",
    ()=>getBookedDatesByCabinId,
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/navigation.react-server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/client/components/navigation.react-server.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$eachDayOfInterval$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/eachDayOfInterval.mjs [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/supabase.js [middleware-edge] (ecmascript)");
;
;
;
async function getCabin(id) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("cabins").select("*").eq("id", id).single();
    // For testing
    // await new Promise((res) => setTimeout(res, 2000));
    if (error) {
        console.error(error);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return data;
}
async function getCabinPrice(id) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("cabins").select("regularPrice, discount").eq("id", id).single();
    if (error) {
        console.error(error);
    }
    return data;
}
const getCabins = async function() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("cabins").select("id, name, maxCapacity, regularPrice, discount, image").order("name");
    // For testing
    // await new Promise((res) => setTimeout(res, 2000));
    if (error) {
        console.error(error);
        throw new Error("Cabins could not be loaded");
    }
    return data;
};
async function getGuest(email) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("guests").select("*").eq("email", email).single();
    // No error here! We handle the possibility of no guest in the sign in callback
    return data;
}
async function getBooking(id) {
    const { data, error, count } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("bookings").select("*").eq("id", id).single();
    if (error) {
        console.error(error);
        throw new Error("Booking could not get loaded");
    }
    return data;
}
async function getBookings(guestId) {
    const { data, error, count } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("bookings")// We actually also need data on the cabins as well. But let's ONLY take the data that we actually need, in order to reduce downloaded data.
    .select("id, created_at, startDate, endDate, numNights, numGuests, totalPrice, guestId, cabinId, cabins(name, image)").eq("guestId", guestId).order("startDate");
    if (error) {
        console.error(error);
        throw new Error("Bookings could not get loaded");
    }
    return data;
}
async function getBookedDatesByCabinId(cabinId) {
    let today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    today = today.toISOString();
    // Getting all bookings
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("bookings").select("*").eq("cabinId", cabinId).or(`startDate.gte.${today},status.eq.checked-in`);
    if (error) {
        console.error(error);
        throw new Error("Bookings could not get loaded");
    }
    // Converting to actual dates to be displayed in the date picker
    const bookedDates = data.map((booking)=>{
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$eachDayOfInterval$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["eachDayOfInterval"])({
            start: new Date(booking.startDate),
            end: new Date(booking.endDate)
        });
    }).flat();
    return bookedDates;
}
async function getSettings() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("settings").select("*").single();
    // await new Promise((res) => setTimeout(res, 5000));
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
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["supabase"].from("guests").insert([
        newGuest
    ]);
    if (error) {
        console.error(error);
        throw new Error("Guest could not be created");
    }
    return data;
} /*
export async function createBooking(newBooking) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([newBooking])
    // So that the newly created object gets returned!
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be created");
  }

  return data;
}
*/  /////////////
 // UPDATE
 /*
// The updatedFields is an object which should ONLY contain the updated data
export async function updateGuest(id, updatedFields) {
  const { data, error } = await supabase
    .from("guests")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }
  return data;
}

export async function updateBooking(id, updatedFields) {
  const { data, error } = await supabase
    .from("bookings")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  return data;
}

/////////////
// DELETE

export async function deleteBooking(id) {
  const { data, error } = await supabase.from("bookings").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  return data;
}
*/ 
}),
"[project]/app/_lib/auth.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$google$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-auth/providers/google.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@auth/core/providers/google.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/data-service.js [middleware-edge] (ecmascript)");
;
;
;
const authConfig = {
    providers: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$core$2f$providers$2f$google$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"])({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET
        })
    ],
    callbacks: {
        authorized ({ auth, request }) {
            return !!auth?.user;
        },
        async signIn ({ user, account, profile }) {
            try {
                const existingGuest = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getGuest"])(user.email);
                if (!existingGuest) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createGuest"])({
                    email: user.email,
                    fullName: user.name
                });
                return true;
            } catch  {
                return false;
            }
        },
        async session ({ session, user }) {
            const guest = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getGuest"])(session.user.email);
            session.user.guestId = guest.id;
            return session;
        }
    },
    pages: {
        signIn: "/login"
    }
};
const { auth, signIn, signOut, handlers: { GET, POST } } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(authConfig);
}),
"[project]/middleware.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/*import { NextResponse } from "next/server";

export function middleware(request) {
  console.log(request);

  return NextResponse.redirect(new URL("/about", request.url));
}*/ __turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/auth.js [middleware-edge] (ecmascript)");
;
const middleware = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["auth"];
const config = {
    matcher: [
        "/account"
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__141936c1._.js.map