import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockMedicines } from "@/data/mockData";
import { ArrowLeft, Pill, Calendar, User, AlertCircle } from "lucide-react";

export default function MedicinesScreen() {
  const navigate = useNavigate();

  return (
    <MobileLayout className="flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 bg-card border-b border-border/50">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => navigate("/dashboard")}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-foreground">My Medicines</h1>
            <p className="text-sm text-muted-foreground">Prescribed medications</p>
          </div>
        </div>

        {/* Summary */}
        <div className="flex items-center gap-4 p-3 bg-medical-teal-light rounded-xl">
          <Pill className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-primary">
            {mockMedicines.length} active prescriptions
          </span>
        </div>
      </div>

      {/* Medicines List */}
      <div className="flex-1 px-6 py-6 space-y-4 overflow-y-auto">
        {mockMedicines.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <Pill className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium mb-1">No medicines prescribed</p>
            <p className="text-sm text-muted-foreground">
              Your medicines will appear here
            </p>
          </div>
        ) : (
          mockMedicines.map((medicine, index) => (
            <Card 
              key={medicine.id} 
              className="p-4 bg-card shadow-soft border-0 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Status Icon */}
                <div className="w-10 h-10 rounded-xl bg-medical-teal-light flex items-center justify-center flex-shrink-0">
                  <Pill className="w-5 h-5 text-primary" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <h3 className="font-semibold text-foreground text-sm">
                      {medicine.name}
                    </h3>
                    <Badge 
                      variant={medicine.status === "active" ? "default" : "outline"}
                      className="text-xs"
                    >
                      {medicine.status}
                    </Badge>
                  </div>
                  
                  {/* Dosage and Frequency */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">{medicine.dosage}</span>
                      <span>•</span>
                      <span>{medicine.frequency}</span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-3 p-3 bg-secondary/50 rounded-lg">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Duration</p>
                      <p className="text-xs font-medium text-foreground">{medicine.duration}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Reason</p>
                      <p className="text-xs font-medium text-foreground">{medicine.reason}</p>
                    </div>
                  </div>

                  {/* Prescribed By */}
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span>{medicine.prescribedBy}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{medicine.prescribedDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Important Note */}
      <div className="px-6 pb-6">
        <div className="flex gap-3 p-4 bg-medical-warning/10 rounded-lg border border-medical-warning/20">
          <AlertCircle className="w-5 h-5 text-medical-warning flex-shrink-0 mt-0.5" />
          <div className="text-xs text-foreground">
            <p className="font-semibold mb-1">Important</p>
            <p className="text-muted-foreground">
              Always follow the prescribed dosage and duration. Contact your doctor if you experience any adverse effects.
            </p>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
