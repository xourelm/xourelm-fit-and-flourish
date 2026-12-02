import hero from "@/assets/hero.jpg.asset.json";
import strength from "@/assets/strength.jpg.asset.json";
import hiit from "@/assets/hiit.jpg.asset.json";
import crossfit from "@/assets/crossfit.jpg.asset.json";
import yoga from "@/assets/yoga.jpg.asset.json";
import boxing from "@/assets/boxing.jpg.asset.json";
import personal from "@/assets/personal.jpg.asset.json";
import trainer1 from "@/assets/trainer1.jpg.asset.json";
import trainer2 from "@/assets/trainer2.jpg.asset.json";
import trainer3 from "@/assets/trainer3.jpg.asset.json";
import trainer4 from "@/assets/trainer4.jpg.asset.json";

export const brand = {
  name: "Xourelm",
  tagline: "Strength. Without limits.",
  hero: hero.url,
  portfolio: "https://www.facebook.com/Xourelm",
};
export const navigation = ["Home", "Programs", "Schedule", "Trainers", "Pricing", "Contact"];
export const stats = [
  { value: 5000, suffix: "+", label: "Strong community" },
  { value: 40, suffix: "+", label: "Expert trainers" },
  { value: 60, suffix: "+", label: "Weekly classes" },
  { value: 10, suffix: "", label: "Years of excellence" },
];
export const programs = [
  {
    name: "Strength Training",
    tag: "BUILD YOUR FOUNDATION",
    image: strength.url,
    description:
      "Move heavy. Move well. Build lasting strength with expert-led lifting and progressive programming.",
    detail:
      "Master the squat, bench press, and deadlift. Our coaches tailor each session to your level, with small-group technique coaching and measurable progression.",
    duration: "60 minutes",
    intensity: "All levels",
  },
  {
    name: "Cardio & HIIT",
    tag: "FIND YOUR NEXT GEAR",
    image: hiit.url,
    description:
      "High energy. Zero wasted minutes. Push your endurance with workouts that keep you moving.",
    detail:
      "Combine rowing, running, and functional movements in focused intervals. Every workout has scalable options so you can challenge yourself at your own pace.",
    duration: "45 minutes",
    intensity: "Moderate to high",
  },
  {
    name: "CrossFit",
    tag: "EXPECT MORE OF YOURSELF",
    image: crossfit.url,
    description:
      "Lift, sprint, and rise to the challenge. Functional training with a community behind every rep.",
    detail:
      "A varied mix of gymnastics, weightlifting, and conditioning. Start with our fundamentals sessions, then join coached daily workouts with modifications for every ability.",
    duration: "60 minutes",
    intensity: "All levels",
  },
  {
    name: "Yoga & Mobility",
    tag: "RECOVER. RECONNECT.",
    image: yoga.url,
    description:
      "Find your balance. Improve mobility, release tension, and make space for a stronger you.",
    detail:
      "Flow through breath-led movement and targeted mobility work. These sessions complement your training, helping improve flexibility, balance, and body awareness.",
    duration: "50 minutes",
    intensity: "Low impact",
  },
  {
    name: "Boxing",
    tag: "POWER WITH PURPOSE",
    image: boxing.url,
    description:
      "Sharpen your focus. Build conditioning and confidence, one powerful combination at a time.",
    detail:
      "Learn footwork, defensive movement, and punching technique through bag work and pad drills. No contact sparring is required. Gloves are available for your first session.",
    duration: "45 minutes",
    intensity: "Moderate to high",
  },
  {
    name: "Personal Training",
    tag: "YOUR GOALS. YOUR PLAN.",
    image: personal.url,
    description:
      "A coach in your corner. One-to-one guidance built around your goals, your body, and your life.",
    detail:
      "Begin with a movement assessment and goal-setting session. Your dedicated coach builds a personalized plan and adapts it as your strength, confidence, and schedule evolve.",
    duration: "60 minutes",
    intensity: "Personalized",
  },
];
export const trainers = [
  {
    name: "Marcus Reed",
    specialty: "Strength & conditioning",
    image: trainer1.url,
    credential: "CSCS · 8 years coaching",
    bio: "Good technique first. Then we find out what you’re really capable of.",
  },
  {
    name: "Sarah Chen",
    specialty: "HIIT & functional fitness",
    image: trainer2.url,
    credential: "NASM-CPT · 6 years coaching",
    bio: "Bring your energy. I’ll bring a session that makes every minute count.",
  },
  {
    name: "Alex Morgan",
    specialty: "Boxing & performance",
    image: trainer3.url,
    credential: "ACE-CPT · 7 years coaching",
    bio: "Confidence is built one round at a time. Let’s get to work.",
  },
  {
    name: "Jordan Davis",
    specialty: "Mobility & personal training",
    image: trainer4.url,
    credential: "NASM-CPT · 5 years coaching",
    bio: "Your strongest self starts with moving better, not just moving more.",
  },
];
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const schedule = days.map((day, index) => ({
  day,
  classes: [
    {
      name: index % 2 === 0 ? "Morning Strength" : "Rise & HIIT",
      time: index > 4 ? "08:00 AM" : "06:00 AM",
      duration: "60 min",
      trainer: index % 2 === 0 ? "Marcus Reed" : "Sarah Chen",
      type: "Strength",
      spots: 6,
    },
    {
      name: index % 2 === 0 ? "Yoga Flow" : "Functional Fitness",
      time: "09:00 AM",
      duration: "50 min",
      trainer: "Jordan Davis",
      type: "Mobility",
      spots: 8,
    },
    {
      name: index % 2 === 0 ? "HIIT Express" : "Boxing Fundamentals",
      time: "12:00 PM",
      duration: "45 min",
      trainer: index % 2 === 0 ? "Sarah Chen" : "Alex Morgan",
      type: "Conditioning",
      spots: 4,
    },
    {
      name: index > 4 ? "Weekend CrossFit" : "After Hours Boxing",
      time: index > 4 ? "03:00 PM" : "06:00 PM",
      duration: "60 min",
      trainer: "Alex Morgan",
      type: "Performance",
      spots: 5,
    },
  ],
}));
export const plans = [
  {
    name: "Basic",
    price: 39,
    description: "Your foundation for a stronger everyday.",
    features: [
      "24/7 gym access",
      "All strength & cardio equipment",
      "Locker rooms & showers",
      "Complimentary fitness assessment",
    ],
    featured: false,
  },
  {
    name: "Pro",
    price: 69,
    description: "More ways to train. More reasons to show up.",
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "Personalized training plan",
      "Monthly progress check-in",
      "Guest pass every month",
    ],
    featured: true,
  },
  {
    name: "Elite",
    price: 119,
    description: "A complete investment in your potential.",
    features: [
      "Everything in Pro",
      "4 personal training sessions / month",
      "Nutrition coaching",
      "Priority class bookings",
      "Recovery zone access",
    ],
    featured: false,
  },
];
export const testimonials = [
  {
    name: "Jamie L.",
    detail: "Member for 18 months",
    quote:
      "I came for the equipment. I stayed for the people. Xourelm gave me a routine I actually look forward to — and confidence that goes way beyond the gym.",
    initials: "JL",
  },
  {
    name: "Daniel R.",
    detail: "Member for 2 years",
    quote:
      "The coaches meet you where you are and help you go further. I’ve never felt judged here — just supported, challenged, and stronger every week.",
    initials: "DR",
  },
  {
    name: "Priya S.",
    detail: "Member for 9 months",
    quote:
      "From my very first class, I felt part of something. Training is now the best part of my day, not another thing on my to-do list.",
    initials: "PS",
  },
];
export const faqs = [
  [
    "Do I need experience to get started?",
    "Not at all. Every program has options for beginners, and your complimentary fitness assessment helps us find the right starting point. Our coaches are here to guide you, not judge you.",
  ],
  [
    "What’s included in the free trial?",
    "Your trial includes a gym visit, an introductory group class, and a conversation with a coach about your goals. Bring comfortable workout clothes, a water bottle, and a photo ID.",
  ],
  [
    "Can I change my membership plan?",
    "Yes. You can request a plan change at the front desk. Our team will explain how the new plan and billing cycle apply before making any changes.",
  ],
  [
    "Is the gym really open 24/7?",
    "Members can access the training floor around the clock. Staffed hours, group classes, and personal training sessions follow their own schedules.",
  ],
  [
    "Do you offer personal training?",
    "Absolutely. We offer one-to-one coaching for all experience levels. Elite includes four sessions each month; other members can ask our team about individual coaching packages.",
  ],
  [
    "How do I book a class?",
    "Choose a day in the schedule and select your class. Our team will help confirm availability and get your first visit arranged.",
  ],
];
