import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Card } from "@/components/ui/card";
import { mockPatient, mockDoctor, mockIntern } from "@/data/mockData";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  Calendar,
  Droplets,
  Stethoscope,
  GraduationCap,
  CreditCard
} from "lucide-react";

export default function ProfileScreen() {
  const navigate = useNavigate();

  const profileItems = [
    { icon: CreditCard, label: "Patient ID", value: mockPatient.patientId },
    { icon: Mail, label: "Email", value: mockPatient.email },
    { icon: Phone, label: "Phone", value: mockPatient.phone },
    { icon: Calendar, label: "Date of Birth", value: mockPatient.dateOfBirth },
    { icon: Droplets, label: "Blood Type", value: mockPatient.bloodType },
  ];

  return (
    <MobileLayout className="flex flex-col">
      {/* Header */}
      <div className="gradient-primary px-6 pt-8 pb-16 rounded-b-[2rem]">
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate("/dashboard")}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">My Profile</h1>
        </div>

        {/* Avatar & Name */}
        <div className="flex flex-col items-center animate-fade-in">
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 shadow-elevated">
            <User className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">{mockPatient.name}</h2>
          <p className="text-white/70 text-sm">Patient</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 -mt-6 pb-6 space-y-4">
        {/* Personal Information */}
        <Card className="p-4 bg-card shadow-card border-0 animate-slide-up">
          <h3 className="font-semibold text-foreground mb-4">Personal Information</h3>
          <div className="space-y-4">
            {profileItems.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Care Team */}
        <Card className="p-4 bg-card shadow-card border-0 animate-slide-up" style={{ animationDelay: "100ms" }}>
          <h3 className="font-semibold text-foreground mb-4">Care Team</h3>
          <div className="space-y-4">
            {/* Doctor */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Assigned Doctor</p>
                <p className="text-sm font-medium text-foreground">{mockDoctor.name}</p>
                <p className="text-xs text-primary">{mockDoctor.specialization}</p>
              </div>
            </div>

            {/* Intern */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Assigned Intern</p>
                <p className="text-sm font-medium text-foreground">{mockIntern.name}</p>
                <p className="text-xs text-muted-foreground">Healthcare Assistant</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </MobileLayout>
  );
}
