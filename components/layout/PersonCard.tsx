import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface PersonCardProps {
  name: string;
  role: string;
  image: string;
  text?: string;
  href?: string;
  small?: boolean;
  children?: ReactNode;
}

/** Portrait on gold with the cut corner, name, role and a short text. */
export function PersonCard({ name, role, image, text, href, small, children }: PersonCardProps) {
  return (
    <li className="pm-person" itemScope itemType="https://schema.org/Person">
      <Image src={image} alt={name} width={small ? 300 : 480} height={small ? 300 : 480} itemProp="image" />
      <h3 itemProp="name">{href ? <Link href={href}>{name}</Link> : name}</h3>
      <p className="font-semibold" itemProp="jobTitle">{role}</p>
      {text && <p className="mt-1.5" itemProp="description">{text}</p>}
      {children}
    </li>
  );
}
