import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProtocolLogoProps {
  name: string;
  logo?: string;
  size?: number;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function getColorFromName(name: string): string {
  const colors = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-amber-500",
    "from-rose-500 to-red-500",
    "from-indigo-500 to-violet-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  return colors[Math.abs(hash) % colors.length];
}

export function ProtocolLogo({ name, logo, size = 32, className }: ProtocolLogoProps) {
  if (logo) {
    return (
      <div
        className={cn("shrink-0 overflow-hidden rounded-full bg-zinc-800", className)}
        style={{ width: size, height: size }}
      >
        <Image
          src={logo}
          alt={`${name} logo`}
          width={size}
          height={size}
          className="object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "shrink-0 overflow-hidden rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold",
        getColorFromName(name),
        className
      )}
      style={{ width: size, height: size, fontSize: size * 0.35 }}
      aria-label={`${name} logo`}
    >
      {getInitials(name)}
    </div>
  );
}
