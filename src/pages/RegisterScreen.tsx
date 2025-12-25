import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MobileLayout } from "@/components/ui/MobileLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Heart, ChevronLeft, AlertCircle } from "lucide-react";

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    
    // Step 2: Medical Information
    bloodType: "",
    gender: "",
    height: "",
    weight: "",
    
    // Step 3: Address Information
    address: "",
    city: "",
    state: "",
    zipCode: "",
    
    // Step 4: Emergency Contact & Health Info
    emergencyContactName: "",
    emergencyContactPhone: "",
    existingConditions: "",
    allergies: "",
    
    // Step 5: Password
    password: "",
    confirmPassword: "",
  });

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Invalid email format";
      }
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
      if (!formData.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    }

    if (step === 2) {
      if (!formData.bloodType) newErrors.bloodType = "Blood type is required";
      if (!formData.gender) newErrors.gender = "Gender is required";
      if (!formData.height) newErrors.height = "Height is required";
      if (!formData.weight) newErrors.weight = "Weight is required";
    }

    if (step === 3) {
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.state.trim()) newErrors.state = "State is required";
      if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";
    }

    if (step === 4) {
      if (!formData.emergencyContactName.trim()) newErrors.emergencyContactName = "Emergency contact name is required";
      if (!formData.emergencyContactPhone.trim()) newErrors.emergencyContactPhone = "Emergency contact phone is required";
      if (!formData.existingConditions.trim()) newErrors.existingConditions = "Please mention any existing conditions";
      if (!formData.allergies.trim()) newErrors.allergies = "Please mention allergies (or 'None')";
    }

    if (step === 5) {
      if (!formData.password) newErrors.password = "Password is required";
      else if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";
      if (!formData.confirmPassword) newErrors.confirmPassword = "Please confirm your password";
      else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (validateStep(5)) {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        toast({
          title: "Registration Successful!",
          description: "Your account has been created. Please login to continue.",
        });
        navigate("/login");
      }, 2000);
    }
  };

  return (
    <MobileLayout className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <div className="gradient-primary px-6 pt-8 pb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-white/90 font-semibold text-sm">MediStream</span>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Create Account</h1>
        <p className="text-white/70 text-sm">Step {currentStep} of 5</p>
      </div>

      {/* Progress Bar */}
      <div className="px-6 -mt-6 mb-8">
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((step) => (
            <div
              key={step}
              className={`flex-1 h-1.5 rounded-full transition-colors ${
                step <= currentStep ? "bg-primary" : "bg-secondary"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 pb-6 overflow-y-auto">
        <div className="space-y-5 animate-slide-up">
          {currentStep === 1 && (
            <>
              <h2 className="text-lg font-semibold text-foreground mb-4">Personal Information</h2>
              
              <div>
                <Label htmlFor="firstName" className="text-sm font-medium text-foreground mb-2 block">
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  placeholder="Enter your first name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  className={`h-11 ${errors.firstName ? "border-red-500" : ""}`}
                />
                {errors.firstName && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.firstName}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="lastName" className="text-sm font-medium text-foreground mb-2 block">
                  Last Name *
                </Label>
                <Input
                  id="lastName"
                  placeholder="Enter your last name"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  className={`h-11 ${errors.lastName ? "border-red-500" : ""}`}
                />
                {errors.lastName && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.lastName}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                  Email *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`h-11 ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.email}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-medium text-foreground mb-2 block">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className={`h-11 ${errors.phone ? "border-red-500" : ""}`}
                />
                {errors.phone && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.phone}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="dateOfBirth" className="text-sm font-medium text-foreground mb-2 block">
                  Date of Birth *
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  className={`h-11 ${errors.dateOfBirth ? "border-red-500" : ""}`}
                />
                {errors.dateOfBirth && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.dateOfBirth}
                  </div>
                )}
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <h2 className="text-lg font-semibold text-foreground mb-4">Medical Information</h2>

              <div>
                <Label htmlFor="bloodType" className="text-sm font-medium text-foreground mb-2 block">
                  Blood Type *
                </Label>
                <select
                  id="bloodType"
                  value={formData.bloodType}
                  onChange={(e) => handleInputChange("bloodType", e.target.value)}
                  className={`w-full h-11 px-3 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.bloodType ? "border-red-500" : ""
                  }`}
                >
                  <option value="">Select blood type</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
                {errors.bloodType && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.bloodType}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="gender" className="text-sm font-medium text-foreground mb-2 block">
                  Gender *
                </Label>
                <select
                  id="gender"
                  value={formData.gender}
                  onChange={(e) => handleInputChange("gender", e.target.value)}
                  className={`w-full h-11 px-3 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.gender ? "border-red-500" : ""
                  }`}
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
                {errors.gender && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.gender}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="height" className="text-sm font-medium text-foreground mb-2 block">
                  Height (cm) *
                </Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="Enter height in cm"
                  value={formData.height}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  className={`h-11 ${errors.height ? "border-red-500" : ""}`}
                />
                {errors.height && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.height}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="weight" className="text-sm font-medium text-foreground mb-2 block">
                  Weight (kg) *
                </Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="Enter weight in kg"
                  value={formData.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                  className={`h-11 ${errors.weight ? "border-red-500" : ""}`}
                />
                {errors.weight && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.weight}
                  </div>
                )}
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              <h2 className="text-lg font-semibold text-foreground mb-4">Address Information</h2>

              <div>
                <Label htmlFor="address" className="text-sm font-medium text-foreground mb-2 block">
                  Street Address *
                </Label>
                <Input
                  id="address"
                  placeholder="Enter your street address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className={`h-11 ${errors.address ? "border-red-500" : ""}`}
                />
                {errors.address && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.address}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="city" className="text-sm font-medium text-foreground mb-2 block">
                  City *
                </Label>
                <Input
                  id="city"
                  placeholder="Enter your city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  className={`h-11 ${errors.city ? "border-red-500" : ""}`}
                />
                {errors.city && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.city}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="state" className="text-sm font-medium text-foreground mb-2 block">
                  State/Province *
                </Label>
                <Input
                  id="state"
                  placeholder="Enter your state"
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                  className={`h-11 ${errors.state ? "border-red-500" : ""}`}
                />
                {errors.state && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.state}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="zipCode" className="text-sm font-medium text-foreground mb-2 block">
                  ZIP/Postal Code *
                </Label>
                <Input
                  id="zipCode"
                  placeholder="Enter your ZIP code"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange("zipCode", e.target.value)}
                  className={`h-11 ${errors.zipCode ? "border-red-500" : ""}`}
                />
                {errors.zipCode && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.zipCode}
                  </div>
                )}
              </div>
            </>
          )}

          {currentStep === 4 && (
            <>
              <h2 className="text-lg font-semibold text-foreground mb-4">Health & Emergency Info</h2>

              <div>
                <Label htmlFor="emergencyContactName" className="text-sm font-medium text-foreground mb-2 block">
                  Emergency Contact Name *
                </Label>
                <Input
                  id="emergencyContactName"
                  placeholder="Name of emergency contact"
                  value={formData.emergencyContactName}
                  onChange={(e) => handleInputChange("emergencyContactName", e.target.value)}
                  className={`h-11 ${errors.emergencyContactName ? "border-red-500" : ""}`}
                />
                {errors.emergencyContactName && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.emergencyContactName}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="emergencyContactPhone" className="text-sm font-medium text-foreground mb-2 block">
                  Emergency Contact Phone *
                </Label>
                <Input
                  id="emergencyContactPhone"
                  type="tel"
                  placeholder="Phone number of emergency contact"
                  value={formData.emergencyContactPhone}
                  onChange={(e) => handleInputChange("emergencyContactPhone", e.target.value)}
                  className={`h-11 ${errors.emergencyContactPhone ? "border-red-500" : ""}`}
                />
                {errors.emergencyContactPhone && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.emergencyContactPhone}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="existingConditions" className="text-sm font-medium text-foreground mb-2 block">
                  Existing Medical Conditions *
                </Label>
                <textarea
                  id="existingConditions"
                  placeholder="List any existing medical conditions (e.g., Diabetes, Hypertension) or 'None'"
                  value={formData.existingConditions}
                  onChange={(e) => handleInputChange("existingConditions", e.target.value)}
                  rows={3}
                  className={`w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none ${
                    errors.existingConditions ? "border-red-500" : ""
                  }`}
                />
                {errors.existingConditions && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.existingConditions}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="allergies" className="text-sm font-medium text-foreground mb-2 block">
                  Known Allergies *
                </Label>
                <textarea
                  id="allergies"
                  placeholder="List any known allergies (medication, food, etc.) or 'None'"
                  value={formData.allergies}
                  onChange={(e) => handleInputChange("allergies", e.target.value)}
                  rows={3}
                  className={`w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none ${
                    errors.allergies ? "border-red-500" : ""
                  }`}
                />
                {errors.allergies && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.allergies}
                  </div>
                )}
              </div>
            </>
          )}

          {currentStep === 5 && (
            <>
              <h2 className="text-lg font-semibold text-foreground mb-4">Set Password</h2>

              <div>
                <Label htmlFor="password" className="text-sm font-medium text-foreground mb-2 block">
                  Password *
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password (min. 8 characters)"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className={`h-11 ${errors.password ? "border-red-500" : ""}`}
                />
                {errors.password && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.password}
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-2">
                  Must be at least 8 characters with mix of letters, numbers, and symbols
                </p>
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground mb-2 block">
                  Confirm Password *
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  className={`h-11 ${errors.confirmPassword ? "border-red-500" : ""}`}
                />
                {errors.confirmPassword && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    {errors.confirmPassword}
                  </div>
                )}
              </div>

              {/* Registration Summary */}
              <Card className="p-4 bg-secondary/50 border-0">
                <h3 className="font-semibold text-foreground mb-3">Registration Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="text-foreground font-medium">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email:</span>
                    <span className="text-foreground font-medium">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Blood Type:</span>
                    <span className="text-foreground font-medium">{formData.bloodType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">City:</span>
                    <span className="text-foreground font-medium">{formData.city}</span>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="px-6 pb-6 space-y-3 border-t border-border/50 pt-6">
        <div className="flex gap-3">
          {currentStep > 1 && (
            <Button
              onClick={handleBack}
              variant="outline"
              className="w-16 h-11"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}
          <Button
            onClick={currentStep === 5 ? handleSubmit : handleNext}
            className="flex-1 h-11"
            disabled={loading}
          >
            {loading ? "Creating Account..." : currentStep === 5 ? "Create Account" : "Next"}
          </Button>
        </div>

        {/* Login Link */}
        <div className="text-center pt-2">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-primary font-semibold hover:underline"
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </MobileLayout>
  );
}
