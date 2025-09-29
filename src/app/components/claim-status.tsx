import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

type Status = "processing" | "verified" | "paid" | "denied";

const STEPS = [
  { id: "processing", label: "Processing" },
  { id: "verified", label: "Verified" },
  { id: "paid", label: "Paid" },
];

export function ClaimStatus({ status }: { status: Status }) {
  if (status === "denied") {
    return (
      <div className="flex items-center gap-2">
        <XCircle className="w-4 h-4 text-destructive" />
        <p className="text-sm font-medium text-destructive">Claim Denied</p>
      </div>
    );
  }

  const currentIndex = STEPS.findIndex(s => s.id === status);

  return (
    <div className="flex items-center gap-x-2 sm:gap-x-4">
      {STEPS.map((step, index) => (
        <div key={step.id} className="flex items-center gap-2">
          <div className="flex items-center justify-center">
            {currentIndex > index ? (
              <CheckCircle2 className="w-4 h-4 text-accent" />
            ) : currentIndex === index ? (
              <Loader2 className="w-4 h-4 text-primary animate-spin" />
            ) : (
              <div className={cn("w-3 h-3 rounded-full bg-muted")} />
            )}
          </div>
          <span
            className={cn(
              "text-xs sm:text-sm transition-colors",
              index <= currentIndex ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}
