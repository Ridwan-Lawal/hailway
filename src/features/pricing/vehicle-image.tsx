import Image, { type StaticImageData } from "next/image";
import taxi from "../../../public/images/vehicles/saloon.webp";
import sedan from "../../../public/images/vehicles/executive.webp";
import van from "../../../public/images/vehicles/people-carrier.webp";

// Content hashes keep optimised thumbnails in sync with the full fleet.
const photos: Record<string, StaticImageData> = {
  saloon: taxi,
  executive: sedan,
  people_carrier: van,
};

export function VehicleImage({
  id,
  eager = false,
  sizes,
}: {
  id: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={photos[id]}
      alt=""
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      unoptimized={!sizes}
      className="w-full h-auto object-contain"
    />
  );
}
