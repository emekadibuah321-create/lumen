import Image from "next/image";

export function DashboardHero({ name }: { name?: string }) {
  return (
    <div className="relative isolate overflow-hidden rounded-2xl">
      <Image
        src="/book.jpg"
        alt="An open book with glowing letters rising from its pages"
        fill
        priority
        sizes="(min-width: 1024px) 1000px, 100vw"
        className="-z-10 object-cover object-[50%_72%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/90 via-forest/60 to-transparent" />
      <div className="max-w-md px-6 py-12 text-white sm:py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">
          {name ? `Welcome back, ${name}` : "Keep learning, one page at a time"}
        </h2>
        <p className="mt-2 text-sm text-white/85">
          Track your topics, finish your assignments and study with partners.
        </p>
      </div>
    </div>
  );
}