import Image from 'next/image';

export function OfficialBrand({ className }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/brand/devon-ivory.svg"
      width={618}
      height={190}
      alt="DEVON ECORESORT"
      loading="eager"
      unoptimized
    />
  );
}
