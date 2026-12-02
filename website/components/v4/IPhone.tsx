import Image from "next/image";

type IPhoneProps = {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Titanium iPhone frame ("frame A"): thin natural-titanium edge, slim black
 * bezel, Dynamic Island and a soft glass reflection. Width comes from the
 * parent; every radius is a percentage so it scales cleanly.
 */
export default function IPhone({ src, alt, priority = false, sizes = "300px", className = "" }: IPhoneProps) {
  return (
    <div className={`v4-phone ${className}`}>
      <div className="v4-phone-bz">
        <div className="v4-phone-scr">
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
          <span className="v4-phone-isl" aria-hidden />
          <span className="v4-phone-gl" aria-hidden />
        </div>
      </div>
    </div>
  );
}
