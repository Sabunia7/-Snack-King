import { Phone } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const StickyCallBar = () => {
  const isMobile = useIsMobile();

  if (!isMobile) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 bg-primary shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
      <a
        href="tel:+17023030380"
        className="flex items-center justify-center gap-2 text-primary-foreground font-bold text-lg"
      >
        <Phone className="h-5 w-5" />
        Call Snack King — (702) 303-0380
      </a>
    </div>
  );
};

export default StickyCallBar;
