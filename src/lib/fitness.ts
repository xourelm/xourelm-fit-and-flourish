export type Units = "metric" | "imperial";
export function calculateBMI(height: number, weight: number, units: Units) {
  if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0)
    return null;
  const meters = units === "metric" ? height / 100 : height * 0.0254;
  const kilograms = units === "metric" ? weight : weight * 0.45359237;
  const value = kilograms / (meters * meters);
  const category =
    value < 18.5
      ? "Underweight"
      : value < 25
        ? "Healthy range"
        : value < 30
          ? "Overweight"
          : "Obesity range";
  const tone = value < 18.5 ? "low" : value < 25 ? "healthy" : value < 30 ? "elevated" : "high";
  return { value, category, tone };
}
export function membershipPrice(monthly: number, yearly: boolean) {
  return yearly ? Number((monthly * 0.8).toFixed(2)) : monthly;
}
export function validateJoin(values: { name: string; email: string; phone: string; goal: string }) {
  const errors: Record<string, string> = {};
  if (values.name.trim().length < 2) errors["name"] = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors["email"] = "Please enter a valid email address.";
  if (values.phone && !/^\+?[\d\s()\-]{7,20}$/.test(values.phone))
    errors["phone"] = "Please enter a valid phone number.";
  if (values.goal.trim().length < 3) errors["goal"] = "Tell us a little about your goal.";
  return errors;
}
