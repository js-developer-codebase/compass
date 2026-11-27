import Image from 'next/image';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface WorkspaceAvatarProps {
  image?: string;
  name: string;
  className?: string;
}

export const WorkspaceAvatar = ({ image, name, className }: WorkspaceAvatarProps) => {
  if (image) {
    return (
      <div className={cn('relative size-9 overflow-hidden rounded-lg', className)}>
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
    );
  }

  return (
    <Avatar className={cn('size-9 rounded-lg', className)}>
      <AvatarFallback className="rounded-lg bg-gradient-to-br from-[#185FA5] to-blue-600 text-sm font-bold uppercase text-white">
        {name.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
};
