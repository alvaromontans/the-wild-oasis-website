import Image from "next/image";
import Link from "next/link";
import { UsersIcon } from "@heroicons/react/24/solid";

function CabinCard({ cabin }) {
  const { id, name, max_capacity, regular_price, discount, image } = cabin;

  return (
    <div className="flex border-primary-800 border">
      <div className="flex-1 relative">
        <Image
          src={image}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          alt={`Cabin ${name}`}
          className="object-cover border-r border-primary-800"
        />
      </div>

      <div className="grow bg-accent-950">
        <div className="pt-5 pb-4 px-7">
          <h3 className="text-accent-400 font-semibold text-2xl mb-3">
            Cabaña {name}
          </h3>

          <div className="flex gap-3 items-center mb-2">
            <UsersIcon className="h-5 w-5 text-primary-700" />
            <p className="text-lg text-primary-200">
              Hasta un máximo de <span className="font-bold">{max_capacity}</span> huéspedes
            </p>
          </div>

          <p className="flex gap-3 justify-end items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-3xl font-[350]">
                  ${regular_price - discount}
                </span>
                <span className="line-through font-semibold text-primary-700">
                  ${regular_price}
                </span>
              </>
            ) : (
              <span className="text-3xl font-[350]">${regular_price}</span>
            )}
            <span className="text-primary-200">/ noche</span>
          </p>
        </div>

        <div className="border-t border-t-primary-800 text-right">
          <Link
            href={`/cabins/${id}`}
            className="border-l border-primary-800 py-4 px-6 inline-block hover:bg-accent-600 transition-all hover:text-primary-100"
          >
            Detalles y reserva &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CabinCard;
