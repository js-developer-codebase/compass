import Image from 'next/image';
import Link from 'next/link';

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center">
      <Image src="/icon.svg" alt="Compass" height={54} width={148} className="h-12 w-auto" priority />
    </Link>
  );
};
