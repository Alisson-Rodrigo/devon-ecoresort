import Image from 'next/image';

export function OfficialBrand({ className, tone = 'ivory' }: { className?: string; tone?: 'ivory' | 'earth' }) {
  return (
    <Image
      className={className}
      src={`/brand/devon-${tone}.svg`}
      width={618}
      height={190}
      alt="DEVON ECORESORT"
      loading="eager"
      unoptimized
    />
  );
}
