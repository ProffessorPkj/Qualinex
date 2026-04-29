"use client";

import { cn } from "../utils/cn";

export function Button({ as = "button", primary, secondary, className = "", children, ...props }: any) {
  const Comp = as;
  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2",
        primary && "bg-[#2563EB] text-white hover:bg-blue-700 hover:shadow-lg hover:scale-[1.02]",
        secondary && "border border-gray-300 bg-white text-[#0F172A] hover:bg-gray-50",
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
