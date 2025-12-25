import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Button } from "@/components/ui/button";
import { Heart, Activity } from "lucide-react";

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <MobileLayout className="flex flex-col items-center justify-between gradient-primary">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center animate-fade-in">
          {/* Logo */}
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-elevated">
              <Heart className="w-12 h-12 text-white" fill="white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-card">
              <Activity className="w-4 h-4 text-primary" />
            </div>
          </div>

          {/* App Name */}
          <h1 className="text-3xl font-bold text-white mb-2">MediStream</h1>
          <p className="text-white/80 text-sm font-medium">Patient Health Dashboard</p>

          {/* Description */}
          <p className="text-white/70 text-xs mt-6 text-center max-w-xs">
            Your complete health management solution. View records, medicines, and stay connected with your healthcare team.
          </p>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="w-full px-6 pb-8 space-y-3 animate-slide-up">
        <Button
          onClick={() => navigate("/register")}
          className="w-full h-12 text-base font-semibold"
        >
          Create New Account
        </Button>
        <Button
          onClick={() => navigate("/login")}
          variant="outline"
          className="w-full h-12 text-base font-semibold bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
        >
          Login
        </Button>
      </div>

      {/* Bottom Text */}
      <p className="pb-4 text-white/60 text-xs">
        Your health, our priority
      </p>
    </MobileLayout>
  );
}

