import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockDocuments } from "@/data/mockData";
import { ArrowLeft, FileText, Download, User, Calendar } from "lucide-react";

export default function DocumentsScreen() {
  const navigate = useNavigate();

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "Lab Report":
        return "🧪";
      case "Medical Imaging":
        return "🖼️";
      case "Prescription":
        return "📋";
      case "Form":
        return "📝";
      default:
        return "📄";
    }
  };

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
            <h1 className="text-xl font-bold text-foreground">Documents</h1>
            <p className="text-sm text-muted-foreground">Medical records & files</p>
          </div>
        </div>

        {/* Summary */}
        <div className="flex items-center gap-4 p-3 bg-medical-teal-light rounded-xl">
          <FileText className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-primary">
            {mockDocuments.length} documents
          </span>
        </div>
      </div>

      {/* Documents List */}
      <div className="flex-1 px-6 py-6 space-y-4 overflow-y-auto">
        {mockDocuments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium mb-1">No documents yet</p>
            <p className="text-sm text-muted-foreground">
              Your documents will appear here
            </p>
          </div>
        ) : (
          mockDocuments.map((doc, index) => (
            <Card 
              key={doc.id} 
              className="p-4 bg-card shadow-soft border-0 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                {/* Document Icon */}
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 text-xl">
                  {getDocumentIcon(doc.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="mb-2">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-foreground text-sm flex-1">
                        {doc.title}
                      </h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground font-medium flex-shrink-0">
                        {doc.type}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{doc.fileSize}</p>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 gap-2 mb-3 py-2 border-t border-b border-border/50">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="w-3 h-3" />
                      <span className="truncate">{doc.uploadedBy}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground justify-end">
                      <Calendar className="w-3 h-3" />
                      <span>{doc.uploadedDate}</span>
                    </div>
                  </div>

                  {/* Download Button */}
                  <Button
                    onClick={() => {
                      // In a real app, this would download the file
                      const message = `Downloading ${doc.title}...`;
                      console.log(message);
                      // You could add a toast notification here
                    }}
                    variant="outline"
                    size="sm"
                    className="w-full h-8 text-xs"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </MobileLayout>
  );
}
