import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockPatient, mockDoctor, mockIntern, mockHealthRecords, mockMedicines, mockDocuments, mockForms } from "@/data/mockData";
import { 
  User, 
  Stethoscope, 
  GraduationCap, 
  FileText, 
  ChevronRight, 
  LogOut,
  Activity,
  Calendar,
  Heart,
  Pill,
  FileCheck,
  ClipboardList
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function DashboardScreen() {
  const navigate = useNavigate();
  const latestRecord = mockHealthRecords[0];

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    navigate("/login");
  };

  return (
    <MobileLayout className="flex flex-col pb-6">
      {/* Header */}
      <div className="gradient-primary px-6 pt-8 pb-12 rounded-b-[2rem]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-white/90 font-semibold text-sm">MediStream</span>
          </div>
          <button 
            onClick={handleLogout}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <LogOut className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="animate-fade-in">
          <p className="text-white/70 text-sm mb-1">Good morning,</p>
          <h1 className="text-2xl font-bold text-white mb-2">{mockPatient.name}</h1>
          <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5 w-fit">
            <span className="text-xs text-white/80">Patient ID:</span>
            <span className="text-xs text-white font-semibold">{mockPatient.patientId}</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 -mt-6 mb-6">
        <div className="grid grid-cols-2 gap-3 animate-slide-up">
          <Card className="p-4 bg-card shadow-card border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-medical-teal-light flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Blood Type</p>
                <p className="font-bold text-foreground">{mockPatient.bloodType}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-card shadow-card border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <Calendar className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Records</p>
                <p className="font-bold text-foreground">{mockHealthRecords.length}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 space-y-4">
        {/* Assigned Doctor */}
        <Card className="p-4 bg-card shadow-soft border-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-soft">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-0.5">Assigned Doctor</p>
              <p className="font-semibold text-foreground">{mockDoctor.name}</p>
              <p className="text-xs text-primary">{mockDoctor.specialization}</p>
            </div>
          </div>
        </Card>

        {/* Assigned Intern */}
        <Card className="p-4 bg-card shadow-soft border-0 animate-slide-up" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-accent-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-0.5">Assigned Intern</p>
              <p className="font-semibold text-foreground">{mockIntern.name}</p>
              <p className="text-xs text-muted-foreground">Healthcare Assistant</p>
            </div>
          </div>
        </Card>

        {/* Latest Health Record */}
        <Card className="p-4 bg-card shadow-soft border-0 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-medical-teal-light flex items-center justify-center">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-muted-foreground">Latest Checkup</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  latestRecord.status === "completed" 
                    ? "bg-medical-success/10 text-medical-success" 
                    : "bg-medical-warning/10 text-medical-warning"
                }`}>
                  {latestRecord.status}
                </span>
              </div>
              <p className="font-semibold text-foreground text-sm truncate">{latestRecord.diagnosis}</p>
              <p className="text-xs text-muted-foreground mt-1">{latestRecord.date}</p>
            </div>
          </div>
        </Card>

        {/* View All Reports Button */}
        <Button
          onClick={() => navigate("/records")}
          variant="outline"
          className="w-full h-14 justify-between bg-card border-border/50 shadow-soft hover:bg-secondary/50 animate-slide-up"
          style={{ animationDelay: "250ms" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <FileText className="w-5 h-5 text-secondary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Health Records</span>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Button>

        {/* Medicines Button */}
        <Button
          onClick={() => navigate("/medicines")}
          variant="outline"
          className="w-full h-14 justify-between bg-card border-border/50 shadow-soft hover:bg-secondary/50 animate-slide-up"
          style={{ animationDelay: "280ms" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <Pill className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div className="text-left">
              <span className="font-semibold text-foreground block">My Medicines</span>
              <span className="text-xs text-muted-foreground">{mockMedicines.length} prescriptions</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Button>

        {/* Documents Button */}
        <Button
          onClick={() => navigate("/documents")}
          variant="outline"
          className="w-full h-14 justify-between bg-card border-border/50 shadow-soft hover:bg-secondary/50 animate-slide-up"
          style={{ animationDelay: "310ms" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div className="text-left">
              <span className="font-semibold text-foreground block">Documents</span>
              <span className="text-xs text-muted-foreground">{mockDocuments.length} files</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Button>

        {/* Forms Button */}
        <Button
          onClick={() => navigate("/forms")}
          variant="outline"
          className="w-full h-14 justify-between bg-card border-border/50 shadow-soft hover:bg-secondary/50 animate-slide-up"
          style={{ animationDelay: "340ms" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div className="text-left">
              <span className="font-semibold text-foreground block">Forms</span>
              <span className="text-xs text-muted-foreground">{mockForms.filter(f => f.status === "pending").length} pending</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Button>

        {/* Profile Button */}
        <Button
          onClick={() => navigate("/profile")}
          variant="outline"
          className="w-full h-14 justify-between bg-card border-border/50 shadow-soft hover:bg-secondary/50 animate-slide-up"
          style={{ animationDelay: "370ms" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <User className="w-5 h-5 text-secondary-foreground" />
            </div>
            <span className="font-semibold text-foreground">My Profile</span>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Button>
      </div>
    </MobileLayout>
  );
}
