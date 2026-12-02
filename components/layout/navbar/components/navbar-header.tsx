import Image from "next/image";
import { Link } from "@/components/ui";

export const NavbarHeader = () => {
  return (
    <Link
      href="#"
      aria-label="Fruity Studio home"
      className="fixed top-4 left-4 z-50 block size-11 mix-blend-difference md:top-5 md:left-6 md:size-12"
    >
      <Image
        src="/logo.png"
        alt=""
        width={1254}
        height={1254}
        priority
        className="size-full object-contain invert"
      />
    </Link>
  );
};
