"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface TownBasketLogoProps {
  variant?: "sidebar" | "auth";
  showCompany?: boolean;
  className?: string;
}

/**
 * Town Basket CRM brand mark & wordmark.
 *
 * Uses the official TownBasket emblem (`public/townbasket-logo.png`) on a
 * crisp white badge so it stays sharp on both dark and light surfaces.
 */
export function TownBasketLogo({
  variant = "sidebar",
  showCompany = false,
  className,
}: TownBasketLogoProps) {
  if (variant === "auth") {
    return (
      <div className={cn("flex flex-col items-center gap-2.5 text-center", className)}>
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-md ring-1 ring-black/10 dark:ring-white/15">
          <Image
            src="/townbasket-logo.png"
            alt="Town Basket CRM"
            width={64}
            height={64}
            priority
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-base font-bold tracking-tight">
            <span>
              <span className="text-[#ef7b00] dark:text-[#ff921f]">Town</span>
              <span className="text-[#166d1d] dark:text-[#45b84e]">Basket</span>
            </span>
            <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              CRM
            </span>
          </div>
          {showCompany && (
            <span className="mt-0.5 text-[11px] font-medium text-muted-foreground">
              MyTownBasket Pvt. Ltd.
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 shadow-sm ring-1 ring-black/10 dark:ring-white/15">
        <Image
          src="/townbasket-logo.png"
          alt="Town Basket CRM"
          width={36}
          height={36}
          priority
          className="h-full w-full object-contain"
        />
      </div>
      <div className="min-w-0 leading-tight">
        <div className="flex items-center gap-1.5 truncate text-sm font-bold tracking-tight">
          <span>
            <span className="text-[#ef7b00] dark:text-[#ff921f]">Town</span>
            <span className="text-[#166d1d] dark:text-[#45b84e]">Basket</span>
          </span>
          <span className="rounded bg-primary/15 px-1 py-0.2 text-[9px] font-semibold uppercase tracking-wider text-primary">
            CRM
          </span>
        </div>
        <p className="truncate text-[10px] font-medium text-muted-foreground">
          MyTownBasket Pvt. Ltd.
        </p>
      </div>
    </div>
  );
}
