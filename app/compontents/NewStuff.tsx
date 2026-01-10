import Image from "next/image";
import React from "react";

const NewStuff = () => {
  return (
    <div className="flex px-2 sm:px-10  gap-10 mx-auto mb-20  ">
      <div className="flex-1 ">
        <Image
          src={"/grofs-pisma.jpg"}
          width={600}
          height={620}
          alt="Grof's pisma"
          className="w-full h-full object-cover max-h-[500px]"
        />
      </div>
      <div className="flex-1 w-full">
        <h2 className="text-center sm:text-left text-3xl mb-4 border-b-2 border-solid border-secondaryColor">
          Grof&apos;s nova kolekcija
        </h2>
      </div>
    </div>
  );
};

export default NewStuff;
