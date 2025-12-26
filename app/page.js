import Link from "next/link";
import Image from "next/image";
import bg from "@/public/bg.png";

export default function Page() {
  return (
    <main className="mt-24">
      <div className="absolute inset-0 -z-10 h-full w-screen">
        <Image
          src={bg}
          fill
          placeholder="blur"
          quality={100}
          className="object-top"
          alt="Image of a cabin in the mountains"
        />
      </div>

      <div className="relative z-10 text-center">
        <h1 className="text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Bienvenidos al paraíso
        </h1>
        <Link
          href="/cabins"
          className="bg-accent-500 px-8 py-6 text-primary-50 text-lg font-semibold hover:bg-accent-700 transition-all"
        >
          Explorar cabañas
        </Link>
      </div>
    </main>
  );
}
