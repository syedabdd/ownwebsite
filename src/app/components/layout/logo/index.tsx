import { getImgPath } from "@/utils/image";
import Image from "next/image";

const Logo = ({ size = 52 }: { size?: number }) => {
  return (
    <a href="#top" aria-label="Back to top" className="block shrink-0">
      <Image
        src={getImgPath("/image.png")}
        alt="Syed Abdullah"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-full object-cover ring-2 ring-white/20 shadow-md transition-[width,height] duration-700 ease-expo"
      />
    </a>
  );
};

export default Logo;
