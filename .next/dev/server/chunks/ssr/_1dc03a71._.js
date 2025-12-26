module.exports = [
"[project]/app/_lib/actions.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"007c46817b2e1548ac847fac32eb3ed165bec27705":"signInAction","00d280601aa7276c830f61804499fd5f28cdd3089f":"signOutAction","406e94ae08397db337f7de90de18962694c8982399":"updateBooking","40ace7f24cc27d1efee9f94f5919dd90be46255bfa":"deleteBooking","40fd8787e7f4797dbd8db0135a70cb573b5ddbcbbf":"updateGuest","6071c585db6bbe7c377aa8cb55fb081e9905ebc90a":"createBooking"},"",""] */ __turbopack_context__.s([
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
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("guests").update(updateData).eq("id", session.user.guestId);
    if (error) throw new Error("Guest could not be updated");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/account/profile");
}
async function createBooking(bookingData, formData) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    if (!session) throw new Error("You must be logged in");
    console.log("createBooking bookingData:", bookingData);
    console.log("createBooking formData:", Object.fromEntries(formData.entries()));
    console.log("session user:", session.user);
    const newBooking = {
        ...bookingData,
        start_date: bookingData.start_date.toISOString(),
        end_date: bookingData.end_date.toISOString(),
        guest_id: session.user.guestId,
        num_guests: Number(formData.get("guests")),
        observations: formData.get("observations")?.slice(0, 1000) ?? "",
        extras_price: 0,
        total_price: bookingData.cabin_price,
        is_paid: false,
        has_breakfast: false,
        status: "unconfirmed"
    };
    console.log("New Booking to insert:", newBooking);
    const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$supabase$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("bookings").insert([
        newBooking
    ]);
    if (error) throw new Error("No se ha podido crear la reserva, intentélo más tarde.");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/cabins/${bookingData.cabin_id}`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/cabins/thankyou");
}
async function deleteBooking(booking_id) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$auth$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["auth"])();
    if (!session) throw new Error("You must be logged in");
    const guestBookings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBookings"])(session.user.guestId);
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
    const guestBookings = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$data$2d$service$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getBookings"])(session.user.guestId);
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
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateGuest, "40fd8787e7f4797dbd8db0135a70cb573b5ddbcbbf", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createBooking, "6071c585db6bbe7c377aa8cb55fb081e9905ebc90a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteBooking, "40ace7f24cc27d1efee9f94f5919dd90be46255bfa", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateBooking, "406e94ae08397db337f7de90de18962694c8982399", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(signInAction, "007c46817b2e1548ac847fac32eb3ed165bec27705", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(signOutAction, "00d280601aa7276c830f61804499fd5f28cdd3089f", null);
}),
"[project]/.next-internal/server/app/account/reservations/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/_lib/actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/actions.js [app-rsc] (ecmascript)");
;
;
}),
"[project]/.next-internal/server/app/account/reservations/page/actions.js { ACTIONS_MODULE0 => \"[project]/app/_lib/actions.js [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "00d280601aa7276c830f61804499fd5f28cdd3089f",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["signOutAction"],
    "40ace7f24cc27d1efee9f94f5919dd90be46255bfa",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteBooking"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$account$2f$reservations$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/account/reservations/page/actions.js { ACTIONS_MODULE0 => "[project]/app/_lib/actions.js [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$_lib$2f$actions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/_lib/actions.js [app-rsc] (ecmascript)");
}),
];

//# sourceMappingURL=_1dc03a71._.js.map