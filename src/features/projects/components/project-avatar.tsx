import Image from 'next/image';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface ProjectAvatarProps {
  image?: string;
  name: string;
  className?: string;
  fallbackClassName?: string;
}

export const ProjectAvatar = ({ image, name, className, fallbackClassName }: ProjectAvatarProps) => {
  if (image) {
    return (
      <div className={cn('relative size-6 overflow-hidden rounded-md', className)}>
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
    );
  }

  return (
    <Avatar className={cn('size-6 rounded-md', className)}>
      <AvatarFallback
        className={cn(
          'rounded-md bg-gradient-to-br from-[#185FA5] to-blue-600 text-xs font-bold uppercase text-white',
          fallbackClassName,
        )}
      >
        {name.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
};
