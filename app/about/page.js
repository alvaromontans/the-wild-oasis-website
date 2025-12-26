import Image from "next/image";
import image1 from "@/public/about-1.jpg";
import image2 from "@/public/about-2.jpg";
import { getCabins } from "../_lib/data-service";

export const revalidate = 86400;

export const metadata = {
  title: "Sobre The Wild Oasis",
};

export const images = [
  {
    src: image1,
    alt: "Cabaña desde fuera",
  },
  {
    src: image2,
    alt: "Familia que gestiona The Wild Oasis"
  }
];

export default async function Page() {
  const cabins = await getCabins();

  return (
    <div className="grid grid-cols-5 gap-x-24 gap-y-32 text-lg items-center">
      <div className="col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Bienvenid@ a The Wild Oasis
        </h1>

        <div className="space-y-8">
          <p>
            Donde la belleza de la naturaleza y la comodidad se fusionan a la perfección.
            Escondido en el corazón de los Dolomitas italianos, este es su
            paraíso lejos de casa. Pero no se trata solo de cabañas de lujo.
            Se trata de la experiencia de reconectar con la naturaleza
            y disfrutar de los placeres sencillos con la familia.
          </p>
          <p>
            Nuestras {cabins.length} cabañas de lujo proporcionan un alojamiento acogedor, pero la verdadera
            libertad y paz la encontrará en las montañas circundantes.
            Pasee por frondosos bosques, respire aire fresco y contemple el
            centelleo de las estrellas desde la calidez de una hoguera o su jacuzzi.
          </p>
          <p>
            Aquí es donde se crean momentos memorables, rodeados por
            el esplendor de la naturaleza. Es un lugar para reducir el ritmo, relajarse y
            sentir la alegría de estar juntos en un entorno precioso.
          </p>
        </div>
      </div>

      {images.map(image => (
        <div key={image.alt} className="relative aspect-square col-span-2">
          <Image
            src={image.src}
            alt={image.alt}
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            fill
          />
        </div>
      ))}

      <div className="col-span-3">
        <h1 className="text-4xl mb-10 text-accent-400 font-medium">
          Gestionado por nuestra familia desde 1962.
        </h1>

        <div className="space-y-8">
          <p>
            Desde 1962, The Wild Oasis ha sido un apreciado refugio familiar.
            Fundado por nuestros abuelos, este remanso de paz ha sido cuidado con amor
            y esmero, y se ha transmitido de generación en generación como testimonio de nuestra
            dedicación por crear un ambiente cálido y acogedor.
          </p>
          <p>
            A lo largo de los años, hemos mantenido la esencia de The Wild Oasis,
            combinando la belleza atemporal de las montañas con el toque personal
            que solo una empresa familiar puede ofrecer. Aquí, usted no es solo un
            huésped, sino que forma parte de nuestra gran familia. Así que únase a nosotros en The
            Wild Oasis pronto, donde la tradición se une a la tranquilidad y cada visita
            es como volver a casa.
          </p>

          <div>
            <a
              href="/cabins"
              className="inline-block mt-4 bg-accent-500 px-8 py-5 text-primary-50 text-lg font-semibold hover:bg-accent-700 transition-all"
            >
              Explora nuestras cabañas
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
