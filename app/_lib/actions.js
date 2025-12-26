"use server";

import { auth, signIn, signOut } from "./auth";
import { getBookings } from "./data-service";
import { supabaseAdmin } from "./supabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateGuest(formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const national_ID = formData.get("national_ID");
  const [nationality, country_flag] = formData.get("nationality").split("%");

  if (!/^[a-zA-Z0-9]{6,12}$/.test(national_ID))
    throw new Error("Please provide a valid national ID");

  const updateData = { nationality, country_flag, national_ID };

  const { data, error } = await supabaseAdmin
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId);

  if (error) throw new Error("Guest could not be updated");

  revalidatePath("/account/profile");
}

export async function createBooking(bookingData, formData) {
  const session = await auth();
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
    status: "unconfirmed",
  };

  console.log("New Booking to insert:", newBooking);

  const { error } = await supabaseAdmin.from("bookings").insert([newBooking]);

  if (error) throw new Error("No se ha podido crear la reserva, intentélo más tarde.");

  revalidatePath(`/cabins/${bookingData.cabin_id}`);

  redirect("/cabins/thankyou");
}

export async function deleteBooking(booking_id) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const guestBookings = await getBookings(session.user.guestId);
  const guestbooking_ids = guestBookings.map((booking) => booking.id);

  if (!guestbooking_ids.includes(booking_id))
    throw new Error("You are not allowed to delete this booking");

  const { error } = await supabaseAdmin
    .from("bookings")
    .delete()
    .eq("id", booking_id);

  if (error) throw new Error("Booking could not be deleted");

  revalidatePath("/account/reservations");
}

export async function updateBooking(formData) {
  const booking_id = Number(formData.get("booking_id"));

  // 1) Authentication
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  // 2) Authorization
  const guestBookings = await getBookings(session.user.guestId);
  const guestbooking_ids = guestBookings.map((booking) => booking.id);

  if (!guestbooking_ids.includes(booking_id))
    throw new Error("You are not allowed to update this booking");

  // 3) Building update data
  const updateData = {
    num_guests: Number(formData.get("num_guests")),
    observations: formData.get("observations").slice(0, 1000),
  };

  // 4) Mutation
  const { error } = await supabaseAdmin
    .from("bookings")
    .update(updateData)
    .eq("id", booking_id)
    .select()
    .single();

  // 5) Error handling
  if (error) throw new Error("Booking could not be updated");

  // 6) Revalidation
  revalidatePath(`/account/reservations/edit/${booking_id}`);
  revalidatePath("/account/reservations");

  // 7) Redirecting
  redirect("/account/reservations");
}

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
