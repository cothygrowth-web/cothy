import * as React from "react";

import { cn } from "./utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        className={cn(
          "bg-white/5 border-white/10 text-white placeholder:text-white/40 flex min-h-16 w-full rounded-md border px-4 py-2 text-sm transition-colors outline-none resize-none disabled:cursor-not-allowed disabled:opacity-50",
          "focus:border-white/30 focus:bg-white/10",
          className,
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };