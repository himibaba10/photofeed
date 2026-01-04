'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Logo = () => {
  const pathName = usePathname();
  const lang = ['en', 'bn'].find((lang) => pathName.startsWith(`/${lang}`));
  return (
    <Link href={`/${lang}`}>
      <Image src='/lws_logo.png' alt='Lws' width={165} height={100} />
    </Link>
  );
};

export default Logo;
