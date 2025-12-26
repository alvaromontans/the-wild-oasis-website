import ReservationList from "@/app/_components/ReservationList";
import { auth } from "@/app/_lib/auth";
import { getBookings } from "@/app/_lib/data-service";

export const metadata = {
  title: "Reservations",
};

export default async function Page() {
  const session = await auth();
  const bookings = await getBookings(session.user.guestId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Tus reservas
      </h2>

      {bookings.length === 0 ? (
        <p className="text-lg">
          No tienes reservas aún. Dale un vistazo a nuestras{" "}
          <a className="underline text-accent-500" href="/cabins">
            cabañas &rarr;
          </a>
        </p>
      ) : (
        <ReservationList bookings={bookings} />
      )}
    </div>
  );
}
