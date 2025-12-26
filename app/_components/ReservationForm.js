"use client";

import { differenceInDays } from "date-fns";
import { useReservation } from "./ReservationContext";
import { createBooking } from "../_lib/actions";
import SubmitButton from "./SubmitButton";

function ReservationForm({ cabin, user }) {
  const { range, resetRange } = useReservation();
  const { max_capacity, regular_price, discount, id } = cabin;

  const start_date = range.from;
  const end_date = range.to;

  const num_nights = differenceInDays(end_date, start_date);
  const cabin_price = num_nights * (regular_price - discount);

  const bookingData = {
    start_date,
    end_date,
    num_nights,
    cabin_price,
    cabin_id: id,
  };

  const createBookingWithData = createBooking.bind(null, bookingData);

  return (
    <div>
      <div className="bg-primary-800 text-primary-100 px-16 py-2 flex justify-between items-center">
        <p>Logueado como</p>

        <div className="flex gap-4 items-center">
          <img
            referrerPolicy="no-referrer"
            className="h-8 rounded-full"
            src={user.image}
            alt={user.name}
          />
          <p>{user.name}</p>
        </div>
      </div>

      <form
        action={async (formData) => {
          console.log("Form Data:", Object.fromEntries(formData.entries()));
          await createBookingWithData(formData);
          resetRange();
        }}
        className="bg-primary-900 text-primary-200 py-10 px-16 text-lg flex gap-5 flex-col"
      >
        <div className="space-y-2">
          <label htmlFor="num_guests">¿Cuántos huéspedes?</label>
          <select
            name="guests"
            id="num_guests"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Selecciona el número de huéspedes...
            </option>
            {Array.from({ length: max_capacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "huésped" : "huéspedes"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            ¿Alguna cosa que debamos saber sobre tu estancia?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            placeholder="¿Mascotas, alergias, tratamientos especiales, etc...?"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          {!(start_date && end_date) || start_date === end_date ? (
            <p className="text-primary-50 text-base">
              Selecciona fechas de llegada y salida para reservar
            </p>
          ) : (
            <SubmitButton pendingLabel="Reserving...">Reserva ahora</SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}

export default ReservationForm;
