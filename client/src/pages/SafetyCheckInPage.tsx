import SafetyCheckIn from "@/components/SafetyCheckIn";

export default function SafetyCheckInPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-primary-dark mb-8 text-center">Safety Check-In</h1>
      <SafetyCheckIn />
    </div>
  );
}