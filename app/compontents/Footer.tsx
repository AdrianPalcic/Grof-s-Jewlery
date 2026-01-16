"use client";

import { Facebook, Instagram } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { categories, infoLinks } from "../constants";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="w-full gap-5 px-4 sm:px-8 mb-4">
      <div className="w-full flex flex-wrap gap-5 sm:px-8 mb-4 ">
        <div className="flex-1 min-w-[250px]">
          <h2 className="text-3xl mb-2">Grof&apos;s Jewelry</h2>
          <p className="font-cormorant">
            Izuzetan nakit izrađen za one koji cijene najfinije stvari u životu.
          </p>
        </div>

        <div className="flex-1 min-w-[250px]">
          <h3 className="uppercase text-lg font-semibold mb-2">Kupujte</h3>
          <ul className="flex flex-col gap-2">
            {categories.map((link) => (
              <Link
                href={`/kategorije/${link.slug}`}
                key={link.slug}
                className=" font-cormorant font-regular text-lg text-[#5A5A5A] transition-colors duration-300 hover:text-secondaryColor"
              >
                <li>{link.text}</li>
              </Link>
            ))}
          </ul>
        </div>

        <div className="flex-1 min-w-[250px]">
          <h3 className="uppercase text-lg font-semibold mb-2">Informacije</h3>
          <ul className="flex flex-col gap-2">
            {infoLinks.map((link) => (
              <Link
                href={`/${link.slug}`}
                key={link.slug}
                className=" font-cormorant font-regular text-lg text-[#5A5A5A] transition-colors duration-300 hover:text-secondaryColor"
              >
                <li>{link.text}</li>
              </Link>
            ))}
          </ul>
        </div>

        <div className="flex-1 min-w-[250px]">
          <h3 className="uppercase text-lg font-semibold mb-2">
            Zapratite nas
          </h3>
          <div className=" mt-2">
            <a
              href="https://www.instagram.com/grof_s_jewelry_unique_gifts/"
              className="w-fit group"
            >
              <h2 className=" text-black mt-4 transition-colors duration-300 group-hover:text-secondaryColor">
                Grof&apos;s Jewelry,{" "}
              </h2>
            </a>
            <a
              className="w-fit group"
              href="https://www.instagram.com/grofs_letters/"
            >
              <h2 className=" text-black mb-4 transition-colors duration-300 group-hover:text-secondaryColor">
                Grof&apos;s Letters
              </h2>
            </a>
          </div>
        </div>
        <div className="flex-1 min-w-[250px]">
          <h3 className="uppercase text-lg font-semibold mb-2">
            Informacije o nama
          </h3>

          <div className="font-cormorant">
            <p>
              <strong>Grof&apos;s Jewelry</strong>, obrt za usluge, proizvodnju
              i trgovinu.
            </p>

            <p>Vl. Iva Peroš.</p>

            <p>Zagreb, Kopernikova ulica 112.</p>

            <p>OIB: 19706383007</p>

            <p>grofsjewelry@gmail.com</p>

            <p>Nije u sustavu PDV-a prema čl. 90 Zakona o PDV-u</p>
          </div>
        </div>
      </div>
      <div className="bg-secondaryColor/50 w-full h-[1px]" />
      <div className="flex justify-center items-center py-3">
        © {new Date().getFullYear()} Grof&apos;s Jewelry - Sva prava zadržana
      </div>
    </footer>
  );
};

export default Footer;
