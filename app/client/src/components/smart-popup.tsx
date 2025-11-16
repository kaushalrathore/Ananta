import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { X, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function SmartPopup() {
  const [, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if popup has been shown in this session
    const hasShownPopup = sessionStorage.getItem("ananta-popup-shown");

    if (!hasShownPopup) {
      // Show popup after 12 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem("ananta-popup-shown", "true");
      }, 12000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleGetEstimate = () => {
    setIsOpen(false);
    setLocation("/get-estimate");
  };

  const handleMaybeLater = () => {
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md border-primary/20" data-testid="popup-estimate">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Calculator className="h-6 w-6 text-primary" />
            </div>
            <DialogTitle className="font-serif text-2xl">Get Your Custom Estimate</DialogTitle>
          </div>
          <DialogDescription className="text-base leading-relaxed">
            Planning your dream furniture? Get an instant cost estimation with Ananta! Our smart calculator helps you budget your perfect space in minutes.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <Button
            onClick={handleGetEstimate}
            className="flex-1 bg-primary text-primary-foreground font-accent font-semibold"
            data-testid="button-popup-get-estimate"
          >
            Get Estimate
          </Button>
          <Button
            onClick={handleMaybeLater}
            variant="outline"
            className="flex-1 font-accent"
            data-testid="button-popup-maybe-later"
          >
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
