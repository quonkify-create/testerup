import { useState, useEffect } from 'react';
import { DollarSign, User } from 'lucide-react';

interface VouchData {
  name: string;
  amount: string;
}

const VouchNotifications = () => {
  const [currentVouch, setCurrentVouch] = useState<VouchData | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const vouches: VouchData[] = [
    { name: "Sarah M.", amount: "$127" },
    { name: "Michael R.", amount: "$89" },
    { name: "Emma L.", amount: "$156" },
    { name: "James K.", amount: "$94" },
    { name: "Lisa C.", amount: "$203" },
    { name: "David H.", amount: "$112" },
    { name: "Anna B.", amount: "$178" },
    { name: "Ryan P.", amount: "$145" },
    { name: "Sophie T.", amount: "$191" },
    { name: "Alex J.", amount: "$167" },
  ];

  useEffect(() => {
    let vouchIndex = 0;
    let showTimer: NodeJS.Timeout;
    let hideTimer: NodeJS.Timeout;

    const showNextVouch = () => {
      setCurrentVouch(vouches[vouchIndex]);
      setIsVisible(true);
      
      // Hide after 5 seconds
      hideTimer = setTimeout(() => {
        setIsVisible(false);
        
        // Wait 8 seconds before showing next
        showTimer = setTimeout(() => {
          vouchIndex = (vouchIndex + 1) % vouches.length;
          showNextVouch();
        }, 8000);
      }, 5000);
    };

    // Start the cycle after initial delay
    const initialDelay = setTimeout(showNextVouch, 3000);

    return () => {
      clearTimeout(initialDelay);
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!currentVouch) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <div
        className={`
          transition-all duration-500 ease-out
          ${isVisible 
            ? 'translate-y-0 opacity-100 scale-100' 
            : 'translate-y-4 opacity-0 scale-95'
          }
        `}
      >
        <div className="glow-card rounded-2xl p-4 max-w-xs backdrop-blur-xl border border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-glow flex items-center justify-center shadow-glow">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground font-medium">
                {currentVouch.name} just earned
              </p>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-lg font-bold text-primary glow-text">
                  {currentVouch.amount}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VouchNotifications;