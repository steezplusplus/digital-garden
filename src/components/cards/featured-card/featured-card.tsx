import Image from 'next/image';

export default function FeaturedCard() {
  return (
    <div className="aspect-square self-start rounded-xl border border-stone-400 bg-white/50 sm:sticky sm:top-10 dark:bg-indigo-100/5">
      <div className="flex h-full flex-col items-center justify-center">
        <div className="relative h-32 w-32 overflow-hidden rounded-full">
          <Image
            fill
            src="/primary.jpg"
            alt="A profile picture"
            sizes="128px"
            className="object-cover"
          />
        </div>
        <p className="mt-2 text-center text-sm">Welcome to the garden.</p>
      </div>
    </div>
  );
}
