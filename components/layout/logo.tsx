import Image from "next/image";
import Link from "next/link";


function Logo() {
  return (
   <Link className="logo" href="/">
        <Image 
          src="/logo.svg" 
          alt="Logo" 
          width={180} 
          height={80} 
          priority
        />
      </Link>
  );
}

export default Logo;