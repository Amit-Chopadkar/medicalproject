import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Card } from "@/components/ui/card";
import { mockHealthRecords } from "@/data/mockData";
import { ArrowLeft, FileText, Calendar, CheckCircle, Clock } from "lucide-react";

export default function HealthRecordsScreen() {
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
            <h1 className="text-xl font-bold text-foreground">Health Records</h1>
            <p className="text-sm text-muted-foreground">Your medical history</p>
          </div>
        </div>

        {/* Summary */}
        <div className="flex items-center gap-4 p-3 bg-medical-teal-light rounded-xl">
          <FileText className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-primary">
            {mockHealthRecords.length} records found
          </span>
        </div>
      </div>

      {/* Records List */}
      <div className="flex-1 px-6 py-6 space-y-4 overflow-y-auto">
        {mockHealthRecords.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium mb-1">No records yet</p>
            <p className="text-sm text-muted-foreground">
              Your health records will appear here
            </p>
          </div>
        ) : (
          mockHealthRecords.map((record, index) => (
            <Card 
              key={record.id} 
              className="p-4 bg-card shadow-soft border-0 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Status Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  record.status === "completed" 
                    ? "bg-medical-success/10" 
                    : "bg-medical-warning/10"
                }`}>
                  {record.status === "completed" ? (
                    <CheckCircle className="w-5 h-5 text-medical-success" />
                  ) : (
                    <Clock className="w-5 h-5 text-medical-warning" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      record.status === "completed" 
                        ? "bg-medical-success/10 text-medical-success" 
                        : "bg-medical-warning/10 text-medical-warning"
                    }`}>
                      {record.status}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {record.date}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-foreground text-sm mb-2">
                    {record.diagnosis}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {record.notes}
                  </p>

                  <div className="mt-3 pt-3 border-t border-border/50">
                    <span className="text-xs text-muted-foreground">
                      Age Group: <span className="font-medium text-foreground">{record.ageGroup}</span>
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </MobileLayout>
  );
}
