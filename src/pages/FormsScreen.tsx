import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockForms } from "@/data/mockData";
import { ArrowLeft, FileText, Calendar, Clock, CheckCircle } from "lucide-react";

export default function FormsScreen() {
  const navigate = useNavigate();
  const [selectedFormId, setSelectedFormId] = useState<string | null>(null);

  const selectedForm = mockForms.find(f => f.id === selectedFormId);

  if (selectedFormId && selectedForm) {
    return <FormDetailScreen form={selectedForm} onBack={() => setSelectedFormId(null)} />;
  }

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
            <h1 className="text-xl font-bold text-foreground">Forms</h1>
            <p className="text-sm text-muted-foreground">Health forms & surveys</p>
          </div>
        </div>

        {/* Summary */}
        <div className="flex items-center gap-4 p-3 bg-medical-teal-light rounded-xl">
          <FileText className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-primary">
            {mockForms.filter(f => f.status === "pending").length} pending forms
          </span>
        </div>
      </div>

      {/* Forms List */}
      <div className="flex-1 px-6 py-6 space-y-4 overflow-y-auto">
        {mockForms.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-foreground font-medium mb-1">No forms yet</p>
            <p className="text-sm text-muted-foreground">
              Forms assigned by your doctor will appear here
            </p>
          </div>
        ) : (
          mockForms.map((form, index) => (
            <Card 
              key={form.id} 
              className="p-4 bg-card shadow-soft border-0 animate-slide-up cursor-pointer hover:shadow-md transition-shadow"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => setSelectedFormId(form.id)}
            >
              <div className="flex items-start gap-4">
                {/* Status Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  form.status === "completed" 
                    ? "bg-medical-success/10" 
                    : "bg-medical-warning/10"
                }`}>
                  {form.status === "completed" ? (
                    <CheckCircle className="w-5 h-5 text-medical-success" />
                  ) : (
                    <Clock className="w-5 h-5 text-medical-warning" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <h3 className="font-semibold text-foreground text-sm">
                      {form.title}
                    </h3>
                    <Badge 
                      variant={form.status === "completed" ? "secondary" : "default"}
                      className="text-xs"
                    >
                      {form.status}
                    </Badge>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-3">
                    {form.description}
                  </p>

                  {/* Dates and Category */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="px-2 py-1 bg-secondary rounded-full font-medium text-foreground">
                      {form.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Assigned: {form.assignedDate}</span>
                    </div>
                    {form.dueDate && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Due: {form.dueDate}</span>
                      </div>
                    )}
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

interface FormDetailScreenProps {
  form: (typeof mockForms)[0];
  onBack: () => void;
}

function FormDetailScreen({ form, onBack }: FormDetailScreenProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(form.status === "completed");

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    // In a real app, this would send the data to the backend
    console.log("Form submitted:", { formId: form.id, data: formData });
  };

  return (
    <MobileLayout className="flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 bg-card border-b border-border/50">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-foreground">{form.title}</h1>
            <p className="text-sm text-muted-foreground">{form.category}</p>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <Badge 
            variant={form.status === "completed" ? "secondary" : "default"}
          >
            {form.status}
          </Badge>
          {form.dueDate && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              Due: {form.dueDate}
            </span>
          )}
        </div>
      </div>

      {/* Form Content */}
      <div className="flex-1 px-6 py-6 space-y-6 overflow-y-auto">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-medical-success/10 flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-medical-success" />
            </div>
            <p className="text-foreground font-semibold mb-2 text-lg">Form Submitted</p>
            <p className="text-sm text-muted-foreground">
              Your form has been successfully submitted. Thank you for completing it.
            </p>
            <Button
              onClick={onBack}
              className="mt-6"
            >
              Back to Forms
            </Button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">{form.description}</p>

            {/* Form Fields */}
            <div className="space-y-4">
              {form.fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>

                  {field.type === "textarea" ? (
                    <textarea
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      rows={4}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    />
                  ) : field.type === "number" ? (
                    <input
                      type="number"
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  ) : field.type === "select" ? (
                    <select
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="">Select an option</option>
                      {field.id === "f2" && field.label.includes("Exercise") && (
                        <>
                          <option value="none">None</option>
                          <option value="1-2">1-2 times</option>
                          <option value="3-4">3-4 times</option>
                          <option value="5+">5+ times</option>
                        </>
                      )}
                      {field.id === "f4" && field.label.includes("Diet") && (
                        <>
                          <option value="vegetarian">Vegetarian</option>
                          <option value="vegan">Vegan</option>
                          <option value="mixed">Mixed</option>
                          <option value="non-vegetarian">Non-Vegetarian</option>
                        </>
                      )}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={formData[field.id] || ""}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="space-y-3 pt-4">
              <Button
                onClick={handleSubmit}
                className="w-full h-11"
              >
                Submit Form
              </Button>
              <Button
                onClick={onBack}
                variant="outline"
                className="w-full h-11"
              >
                Cancel
              </Button>
            </div>
          </>
        )}
      </div>
    </MobileLayout>
  );
}
