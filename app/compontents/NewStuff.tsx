import Image from "next/image";
import Link from "next/link";
import React from "react";

const NewStuff = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row px-2 sm:px-10  gap-10 mx-auto mb-20  ">
      <div className="flex-1 ">
        <Image
          src={"/grofs-pisma.jpg"}
          width={600}
          height={620}
          alt="Grof's pisma"
          className="w-full h-full object-cover max-h-[700px]"
        />
      </div>
      <div className="flex-1 w-full">
        <h2 className="text-center sm:text-left text-3xl mb-4 border-b-2 border-solid border-secondaryColor">
          Grof&apos;s nova kolekcija
        </h2>
        <p className="text-xl text-black mb-1">
          "Grof&apos;s poklon pisma su ručno rađena pisma koja u sebi skrivaju
          male poklone, znakove pažnje poput posebne knjižne oznake, vrečice
          čaja ili kave, tople inspirativne poruke... Ona su mali podsjetnici na
          važnost malih trenutaka koji nas ispunjavaju u užurbanom svakodnevnom
          životu...
        </p>
        <p className="text-xl text-black mb-1">
          Grof&apos;s pisma su nastala iz ideje, da podsjetimo, kako je nekada
          primanje kuverte s pismom u poštanski sandučić bio radostan trenutak
          koji je u sebi nosio iščekivanje da se otvori kuverta i pročita njen
          sadržaj...
        </p>
        <p className="text-xl text-black mb-1">
          Ovim divnim projektom želimo podsjetiti vas i nas podsjetiti na
          toplinu rukom pisanih pisama, malih znakova pažnje koji ispisuju priče
          o važnosti prijateljstva i brige o sebi... Svaki primjerak poklon
          pisma izrađujem ručno, u malim serijama s naglaskom na detalje, a
          svako poklon pismo sadrži rukom pisanu poruku, ručno izrađeni čestitku
          s džepićem u kojoj se nalaze mali pokloni za osjećaj topline.
        </p>
        <p className="text-xl text-black mb-1">
          Grof&apos;s poklon pisma se šalju poštom, i spremna su za darivanje...
          Početkom svakog mjeseca ćemo vam predstaviti limitiranu mjesečnu
          ediciju pisama čiji primjerak možete naručiti putem našeg virtualnog
          gift shop najkasnije do 20-og u mjesecu kako bi vaše pismo sigurno
          doputovalo do vas do kraja mjeseca..."
        </p>
        <p className="text-xl text-black mt-4">Spread love and light</p>
        <a
          href="https://www.instagram.com/grof_s_jewelry_unique_gifts/"
          className="w-fit group"
        >
          <h2 className="text-xl text-black mt-4 transition-colors duration-300 group-hover:text-secondaryColor">
            Grof&apos;s Jewelry,{" "}
          </h2>
        </a>
        <a
          className="w-fit group"
          href="https://www.instagram.com/grofs_letters/"
        >
          <h2 className="text-xl text-black mb-4 transition-colors duration-300 group-hover:text-secondaryColor">
            Grof&apos;s Letters
          </h2>
        </a>
        <Link className="w-fit" href="/kategorije/grofs-pisma">
          <button className="btn ">Grof&apos;s Pisma</button>
        </Link>
      </div>
    </div>
  );
};

export default NewStuff;
