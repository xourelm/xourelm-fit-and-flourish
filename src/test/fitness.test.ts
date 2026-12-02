import { describe, expect, it } from "vitest";
import { calculateBMI, membershipPrice, validateJoin } from "@/lib/fitness";

describe("BMI calculation", () => {
  it("calculates metric BMI and healthy range", () => {
    const r = calculateBMI(175, 70, "metric");
    expect(r?.value).toBeCloseTo(22.857, 2);
    expect(r?.category).toBe("Healthy range");
  });
  it("calculates the equivalent imperial result", () => {
    expect(calculateBMI(68.8976378, 154.3235835, "imperial")?.value).toBeCloseTo(22.857, 2);
  });
  it("rejects invalid and non-positive measurements", () => {
    expect(calculateBMI(0, 70, "metric")).toBeNull();
    expect(calculateBMI(175, -1, "metric")).toBeNull();
    expect(calculateBMI(NaN, 70, "metric")).toBeNull();
  });
  it("classifies all adult BMI ranges", () => {
    expect(calculateBMI(100, 18, "metric")?.category).toBe("Underweight");
    expect(calculateBMI(100, 25, "metric")?.category).toBe("Overweight");
    expect(calculateBMI(100, 30, "metric")?.category).toBe("Obesity range");
  });
});
describe("membership billing", () => {
  it("applies a 20% yearly discount", () => {
    expect(membershipPrice(69, true)).toBe(55.2);
    expect(membershipPrice(39, true)).toBe(31.2);
    expect(membershipPrice(119, true)).toBe(95.2);
  });
  it("keeps monthly prices unchanged", () => {
    expect(membershipPrice(69, false)).toBe(69);
  });
});
describe("join validation", () => {
  it("accepts valid details with optional phone", () => {
    expect(
      validateJoin({
        name: "Jamie Lee",
        email: "jamie@example.com",
        phone: "",
        goal: "Build strength",
      }),
    ).toEqual({});
  });
  it("rejects missing names, malformed emails, phones, and goals", () => {
    const errors = validateJoin({ name: "", email: "invalid", phone: "letters", goal: "" });
    expect(Object.keys(errors)).toEqual(["name", "email", "phone", "goal"]);
  });
});
