"use client";

import Image from "next/image";

const Header = () => {
  return (
    <header className="h-16 sticky top-0 z-50 bg-color-neutral dark:bg-background-dark/60 backdrop-blur-md shadow-md">
      <div className="mx-auto max-w-7xl h-full px-4 flex items-center justify-between">
        <h1 className="text-h2 italic font-chillax tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-[var(--color-primary-sapphire)] via-[var(--color-secondary-neon)] to-[var(--color-secondary-aquamarine)] drop-shadow-[0_6px_18px_rgba(0,87,192,0.28)]">
            Tymira
          </span>
          <span className="ml-2 font-campton italic text-accent-bittersweet drop-shadow-[0_3px_10px_rgba(255,113,91,0.45)]">
            Health
          </span>
        </h1>

        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="size-11 rounded-full overflow-hidden ring-2 ring-offset-2 ring-offset-white dark:ring-offset-background-dark ring-[color:var(--color-secondary-aquamarine)] shadow-md">
              <Image
                src="/default.jpg" // <- put your image in /public/avatar.png
                alt="User avatar"
                width={44}
                height={44}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
