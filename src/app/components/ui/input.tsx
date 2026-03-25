import * as React from "react";

import { cn } from "./utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        data-slot="input"
        className={cn(
          "bg-white/5 border-white/10 text-white placeholder:text-white/40 flex h-10 w-full rounded-md border px-4 py-2 text-sm transition-colors outline-none disabled:pointer-events-none disabled:opacity-50",
          "focus:border-white/30 focus:bg-white/10",
          className,
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };