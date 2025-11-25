module.exports = [
"[project]/app/_lib/actions.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"001fe04bb2e92f00e73f8ae7490e20e5b52c069b4c":"signOutAction","00780778856507d19190dd9ad9d74ac63104f67756":"signInAction","40456353fe902489913a753719dba3acf304126f0d":"updateGuest","407c85c87ab7b4ebd8cbe4f6064b36deec9461173a":"deleteBooking","40c668d774ff12d81fa0e338516ac07cb5bd8d25c3":"updateBooking","60ebcf2ea643fd603cb88489e7d15c627afa288b3b":"createBooking"},"",""] */ __turbopack_context__.s([
    "createBooking",
    ()=>createBooking,
    "deleteBooking",
    ()=>deleteBooking,
    "signInAction",
    ()=>signInAction,
    "signOutAction",
    ()=>signOutAction,
    "updateBooking",
    ()=>updateBooking,
    "updateGuest",
    ()=>updateGuest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$app$2d$render$2f$encryption$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/app-render/encryption.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/auth.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/data-service.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/supabase.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
async function updateGuest(formData) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    if (!session) throw new Error("You must be logged in");
    const national_ID = formData.get("national_ID");
    const [nationality, country_flag] = formData.get("nationality").split("%");
    if (!/^[a-zA-Z0-9]{6,12}$/.test(national_ID)) throw new Error("Please provide a valid national ID");
    const updateData = {
        nationality,
        country_flag,
        national_ID
    };
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("guests").update(updateData).eq("id", session.user.guest_id);
    if (error) throw new Error("Guest could not be updated");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/account/profile");
}
async function createBooking(bookingData, formData) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    if (!session) throw new Error("You must be logged in");
    const newBooking = {
        ...bookingData,
        guest_id: session.user.guest_id,
        num_guests: Number(formData.get("num_guests")),
        observations: formData.get("observations").slice(0, 1000),
        extrasPrice: 0,
        total_price: bookingData.cabinPrice,
        isPaid: false,
        hasBreakfast: false,
        status: "unconfirmed"
    };
    const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("bookings").insert([
        newBooking
    ]);
    if (error) throw new Error("Booking could not be created");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/cabins/${bookingData.cabin_id}`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/cabins/thankyou");
}
async function deleteBooking(booking_id) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    if (!session) throw new Error("You must be logged in");
    const guestBookings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBookings"])(session.user.guest_id);
    const guestbooking_ids = guestBookings.map((booking)=>booking.id);
    if (!guestbooking_ids.includes(booking_id)) throw new Error("You are not allowed to delete this booking");
    const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("bookings").delete().eq("id", booking_id);
    if (error) throw new Error("Booking could not be deleted");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/account/reservations");
}
async function updateBooking(formData) {
    const booking_id = Number(formData.get("booking_id"));
    // 1) Authentication
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    if (!session) throw new Error("You must be logged in");
    // 2) Authorization
    const guestBookings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBookings"])(session.user.guest_id);
    const guestbooking_ids = guestBookings.map((booking)=>booking.id);
    if (!guestbooking_ids.includes(booking_id)) throw new Error("You are not allowed to update this booking");
    // 3) Building update data
    const updateData = {
        num_guests: Number(formData.get("num_guests")),
        observations: formData.get("observations").slice(0, 1000)
    };
    // 4) Mutation
    const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("bookings").update(updateData).eq("id", booking_id).select().single();
    // 5) Error handling
    if (error) throw new Error("Booking could not be updated");
    // 6) Revalidation
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/account/reservations/edit/${booking_id}`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/account/reservations");
    // 7) Redirecting
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/account/reservations");
}
async function signInAction() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["signIn"])("google", {
        redirectTo: "/account"
    });
}
async function signOutAction() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["signOut"])({
        redirectTo: "/"
    });
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    updateGuest,
    createBooking,
    deleteBooking,
    updateBooking,
    signInAction,
    signOutAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateGuest, "40456353fe902489913a753719dba3acf304126f0d", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createBooking, "60ebcf2ea643fd603cb88489e7d15c627afa288b3b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteBooking, "407c85c87ab7b4ebd8cbe4f6064b36deec9461173a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateBooking, "40c668d774ff12d81fa0e338516ac07cb5bd8d25c3", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(signInAction, "00780778856507d19190dd9ad9d74ac63104f67756", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(signOutAction, "001fe04bb2e92f00e73f8ae7490e20e5b52c069b4c", null);
}),
"[project]/.next-internal/server/app/login/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/_lib/actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/actions.js [app-rsc] (ecmascript)");
;
;
;
;
;
;
}),
"[project]/.next-internal/server/app/login/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/_lib/actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "001fe04bb2e92f00e73f8ae7490e20e5b52c069b4c",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["signOutAction"],
    "00780778856507d19190dd9ad9d74ac63104f67756",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["signInAction"],
    "40456353fe902489913a753719dba3acf304126f0d",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateGuest"],
    "407c85c87ab7b4ebd8cbe4f6064b36deec9461173a",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteBooking"],
    "40c668d774ff12d81fa0e338516ac07cb5bd8d25c3",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateBooking"],
    "60ebcf2ea643fd603cb88489e7d15c627afa288b3b",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createBooking"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$login$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/login/page/actions.js { ACTIONS_MODULE0 => "[project]/app/_lib/actions.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/actions.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_e6c18a90._.js.map