import { ReactNode } from "react";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
  showSafeArea?: boolean;
}

export function MobileLayout({ children, className = "", showSafeArea = true }: MobileLayoutProps) {
  return (
    <div 
      className={`
        min-h-screen max-w-md mx-auto bg-background
        ${showSafeArea ? 'safe-area-top safe-area-bottom' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
