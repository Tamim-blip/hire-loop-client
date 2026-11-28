import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type UserAvatarProps = {
  name: string;
  image?: string | null;
  className?: string;
};

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?"
  );
}

export function UserAvatar({ name, image, className }: UserAvatarProps) {
  return (
    <Avatar aria-hidden className={cn("size-8", className)}>
      {image ? <AvatarImage src={image} alt="" /> : null}

      <AvatarFallback>{getInitials(name)}</AvatarFallback>
    </Avatar>
  );
}
