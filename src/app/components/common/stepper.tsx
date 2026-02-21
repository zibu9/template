import { Check } from "lucide-react";

interface Step {
  label: string;
  status: "completed" | "active" | "pending";
}

interface StepperProps {
  steps: Step[];
}

export function Stepper({ steps }: StepperProps) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                step.status === "completed"
                  ? "bg-primary border-primary text-white"
                  : step.status === "active"
                  ? "border-primary bg-white text-primary"
                  : "border-gray-300 bg-white text-gray-400"
              }`}
            >
              {step.status === "completed" ? (
                <Check className="w-5 h-5" />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <span
              className={`mt-2 text-xs text-center max-w-[100px] ${
                step.status === "active" ? "font-medium text-primary" : "text-gray-500"
              }`}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`flex-1 h-0.5 mx-2 transition-colors ${
                step.status === "completed" ? "bg-primary" : "bg-gray-300"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
