import Link from "next/link";
import Image from "next/image";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
import DeleteReservation from "./DeleteReservation";
import { es } from "date-fns/locale";


export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
    locale: es,
  }).replace("about ", "");

export function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function ReservationCard({ booking, onDelete }) {
  const {
    id,
    start_date,
    end_date,
    num_nights,
    total_price,
    num_guests,
    created_at,
    cabins: { name, image },
  } = booking;

  return (
    <div className="flex border border-primary-800">
      <div className="relative h-32 aspect-square">
        <Image
          src={image}
          alt={`Cabin ${name}`}
          fill
          className="object-cover border-r border-primary-800"
        />
      </div>

      <div className="grow px-6 py-3 flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            {num_nights} noches en la cabaña {name}
          </h3>
          {isPast(new Date(start_date)) ? (
            <span className="bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              pasada
            </span>
          ) : (
            <span className="bg-green-800 text-green-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm">
              próximamente
            </span>
          )}
        </div>

        <p className="text-lg text-primary-300">
          {capitalizeFirst(format(new Date(start_date), "EEEE, dd MMM yyyy", { locale: es }))} (
          {isToday(new Date(start_date))
            ? "Hoy"
            : formatDistanceFromNow(start_date)}
          ) &mdash; {capitalizeFirst(format(new Date(end_date), "EEEE, dd MMM yyyy", { locale: es }))}
        </p>

        <div className="flex gap-5 mt-auto items-baseline">
          <p className="text-xl font-semibold text-accent-400">{total_price} €</p>
          <p className="text-primary-300">&bull;</p>
          <p className="text-lg text-primary-300">
            {num_guests} huésped{num_guests > 1 && "es"}
          </p>
          <p className="ml-auto text-sm text-primary-400">
            Reserva hecha el {capitalizeFirst(format(new Date(created_at), "EEEE, dd MMM yyyy, p", { locale: es }))}
          </p>
        </div>
      </div>

      {!isPast(start_date) ? <div className="flex flex-col border-l border-primary-800 w-[100px]">
        <>
          <Link
            href={`/account/reservations/edit/${id}`}
            className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 border-b border-primary-800 grow px-3 hover:bg-accent-600 transition-colors hover:text-primary-900"
          >
            <PencilSquareIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
            <span className="mt-1">Edit</span>
          </Link>
          <DeleteReservation booking_id={id} onDelete={onDelete} />
        </>
      </div> : null}
    </div>
  );
}

export default ReservationCard;
