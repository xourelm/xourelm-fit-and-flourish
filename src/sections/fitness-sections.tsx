import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Dumbbell,
  HeartPulse,
  MapPin,
  Plus,
  ShieldCheck,
  Star,
  Target,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Reveal, SectionHeading } from "@/components/section-heading";
import { days, faqs, plans, programs, schedule, stats, testimonials, trainers } from "@/data/gym";
import { calculateBMI, membershipPrice, validateJoin, type Units } from "@/lib/fitness";

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      const p = Math.min((now - start) / 1200, 1);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible]);
  return (
    <div ref={ref} className="stats-bar">
      <div className="shell stats-grid">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>
              {Math.round(stat.value * progress).toLocaleString("en-US")}
              <span>{stat.suffix}</span>
            </strong>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Features() {
  const features = [
    {
      icon: Dumbbell,
      title: "Built for performance",
      copy: "World-class equipment. Purpose-built spaces. Everything you need to raise your game.",
    },
    {
      icon: ShieldCheck,
      title: "Coaches who care",
      copy: "Certified experts who know your name, understand your goals, and push you further.",
    },
    {
      icon: Clock3,
      title: "Your time. Your terms.",
      copy: "Early bird or night owl. With 24/7 member access, your training fits your life.",
    },
    {
      icon: Target,
      title: "A plan that’s yours",
      copy: "No one-size-fits-all workouts. A clear path built around you and where you want to go.",
    },
  ];
  return (
    <section className="section" id="why">
      <Reveal className="shell">
        <SectionHeading
          eyebrow="The Xourelm difference"
          title="Not just a gym."
          accent="Your edge."
        >
          <p className="section-copy">
            The right environment changes everything.
            <br />
            We built ours to bring out your best.
          </p>
        </SectionHeading>
        <div className="feature-grid">
          {features.map((f) => (
            <article className="feature-card" key={f.title}>
              <div className="feature-icon">
                <f.icon size={22} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.copy}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export function Programs() {
  const [selected, setSelected] = useState<(typeof programs)[number] | null>(null);
  return (
    <section className="section section-alt" id="programs">
      <Reveal className="shell">
        <SectionHeading eyebrow="Find your fire" title="Different goals." accent="Same drive.">
          <p className="section-copy">
            Six ways to get stronger. One place to make it happen.
            <br />
            Find the training that moves you.
          </p>
        </SectionHeading>
        <div className="program-grid">
          {programs.map((p, i) => (
            <article className="program-card" key={p.name}>
              <div className="program-image">
                <img src={p.image} alt={`${p.name} at the gym`} loading="lazy" />
                <span className="program-number">0{i + 1}</span>
              </div>
              <div className="program-body">
                <small>{p.tag}</small>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <Button variant="link" onClick={() => setSelected(p)}>
                  Explore program <ArrowUpRight size={14} />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent>
          {selected && (
            <>
              <DialogTitle className="font-display text-3xl">{selected.name}</DialogTitle>
              <DialogDescription>{selected.detail}</DialogDescription>
              <div className="flex gap-6 text-sm text-primary">
                <span>
                  <Clock3 className="inline mr-2" size={16} />
                  {selected.duration}
                </span>
                <span>{selected.intensity}</span>
              </div>
              <Button variant="hero" asChild>
                <a href="#contact" onClick={() => setSelected(null)}>
                  Try this program <ArrowRight />
                </a>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
export function Schedule({ onBook }: { onBook: (value: string) => void }) {
  const [day, setDay] = useState("Mon");
  const classes = schedule.find((s) => s.day === day)?.classes ?? [];
  return (
    <section className="section" id="schedule">
      <Reveal className="shell">
        <SectionHeading eyebrow="Make time for yourself" title="Show up." accent="Get stronger.">
          <p className="section-copy">
            A full week of energy, focus, and progress.
            <br />
            Your next great workout is on the schedule.
          </p>
        </SectionHeading>
        <div className="day-tabs" role="tablist" aria-label="Class day">
          {days.map((d) => (
            <Button
              key={d}
              role="tab"
              aria-selected={day === d}
              variant={day === d ? "default" : "secondary"}
              onClick={() => setDay(d)}
            >
              {d}
            </Button>
          ))}
        </div>
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Class</th>
              <th className="schedule-trainer">Coach</th>
              <th>Availability</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c.name}>
                <td>
                  {c.time}
                  <span className="block text-xs text-muted-foreground font-sans mt-1">
                    {c.duration}
                  </span>
                </td>
                <td>
                  <span className="class-name">{c.name}</span>
                  <span className="class-tag">{c.type}</span>
                </td>
                <td className="schedule-trainer text-muted-foreground text-xs">{c.trainer}</td>
                <td>
                  <div className="flex items-center justify-between gap-2">
                    <span className="hidden sm:inline text-xs text-muted-foreground">
                      {c.spots} spots left
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      aria-label={`Book ${c.name}`}
                      onClick={() => onBook(`${day} · ${c.name} · ${c.time}`)}
                    >
                      Book <ArrowUpRight size={12} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted-foreground mt-5 flex items-center gap-2">
          <Clock3 size={14} /> All classes are coach-led. All fitness levels welcome.
        </p>
      </Reveal>
    </section>
  );
}
export function Trainers() {
  const [selected, setSelected] = useState<(typeof trainers)[number] | null>(null);
  return (
    <section className="section section-alt" id="trainers">
      <Reveal className="shell">
        <SectionHeading eyebrow="In your corner" title="Real expertise." accent="Real energy.">
          <p className="section-copy">
            More than trainers. Your biggest supporters.
            <br />
            Meet the people who make progress personal.
          </p>
        </SectionHeading>
        <div className="trainer-grid">
          {trainers.map((t) => (
            <article className="trainer-card" key={t.name}>
              <div className="trainer-image">
                <img src={t.image} alt={`${t.name}, ${t.specialty} coach`} loading="lazy" />
                <div className="trainer-reveal">
                  <p className="text-xs">{t.bio}</p>
                  <Button variant="glass" size="sm" onClick={() => setSelected(t)}>
                    Meet {t.name.split(" ")[0]} <ArrowUpRight />
                  </Button>
                </div>
              </div>
              <h3>{t.name}</h3>
              <p>{t.specialty}</p>
            </article>
          ))}
        </div>
      </Reveal>
      <Dialog
        open={!!selected}
        onOpenChange={(o) => {
          if (!o) setSelected(null);
        }}
      >
        <DialogContent>
          {selected && (
            <>
              <DialogTitle>{selected.name}</DialogTitle>
              <DialogDescription>
                {selected.credential} — {selected.specialty}
              </DialogDescription>
              <p className="section-copy">{selected.bio}</p>
              <Button asChild variant="hero">
                <a href="#contact" onClick={() => setSelected(null)}>
                  Arrange an introduction <ArrowRight />
                </a>
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
export function BMICalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<ReturnType<typeof calculateBMI>>(null);
  const [error, setError] = useState("");
  function changeUnits(next: Units) {
    if (next === units) return;
    setHeight((h) =>
      h ? String(Number((Number(h) * (next === "imperial" ? 1 / 2.54 : 2.54)).toFixed(1))) : "",
    );
    setWeight((w) =>
      w
        ? String(
            Number((Number(w) * (next === "imperial" ? 1 / 0.45359237 : 0.45359237)).toFixed(1)),
          )
        : "",
    );
    setUnits(next);
    setResult(null);
    setError("");
  }
  return (
    <section className="section" id="bmi">
      <Reveal className="shell bmi-grid">
        <div>
          <div className="eyebrow">Know your starting point</div>
          <h2 className="section-title">
            Small steps.
            <br />
            <span className="text-primary">Stronger tomorrow.</span>
          </h2>
          <p className="section-copy mt-6">
            Progress starts with understanding where you are. Check your BMI, set your intention,
            and let’s build a plan that goes beyond the numbers.
          </p>
          <div className="flex items-center gap-3 mt-7 text-primary">
            <HeartPulse size={22} />
            <span className="text-xs text-muted-foreground">
              Your health is more than a single number.
            </span>
          </div>
        </div>
        <form
          className="bmi-tool"
          onSubmit={(e) => {
            e.preventDefault();
            const r = calculateBMI(Number(height), Number(weight), units);
            setResult(r);
            setError(r ? "" : "Enter a positive height and weight.");
          }}
        >
          <div className="flex items-center justify-between gap-3 mb-7">
            <h3 className="text-2xl">BMI Calculator</h3>
            <div className="segmented">
              <Button
                type="button"
                variant={units === "metric" ? "default" : "ghost"}
                aria-pressed={units === "metric"}
                onClick={() => changeUnits("metric")}
              >
                Metric
              </Button>
              <Button
                type="button"
                variant={units === "imperial" ? "default" : "ghost"}
                aria-pressed={units === "imperial"}
                onClick={() => changeUnits("imperial")}
              >
                Imperial
              </Button>
            </div>
          </div>
          <div className="field-row">
            <label className="field">
              Height ({units === "metric" ? "cm" : "in"})
              <input
                type="number"
                min="0.1"
                step="any"
                placeholder={units === "metric" ? "175" : "69"}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              />
            </label>
            <label className="field">
              Weight ({units === "metric" ? "kg" : "lb"})
              <input
                type="number"
                min="0.1"
                step="any"
                placeholder={units === "metric" ? "70" : "154"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
            </label>
          </div>
          <Button className="w-full mt-6" variant="hero" type="submit">
            Calculate my BMI <ArrowRight />
          </Button>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {result && (
            <div className={`bmi-result ${result.tone}`} role="status">
              <div className="flex items-center justify-between">
                <strong>{result.value.toFixed(1)}</strong>
                <span>{result.category}</span>
              </div>
              <div className="bmi-scale">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
          <p className="text-[10px] text-muted-foreground leading-relaxed mt-5">
            For adults only. BMI is a general guide, not a diagnosis; it does not account for muscle
            mass. Speak to a health professional for personalized advice.
          </p>
        </form>
      </Reveal>
    </section>
  );
}
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  return (
    <section className="section section-alt" id="stories">
      <Reveal className="shell">
        <SectionHeading eyebrow="Stronger together" title="Real people." accent="Real progress." />
        <div className="testimonial-grid">
          <div>
            <div className="transformation-pair">
              <div className="transformation-photo">
                <img
                  src={programs[1]?.image}
                  alt="An athlete building a consistent fitness routine"
                  loading="lazy"
                />
                <span>The commitment</span>
              </div>
              <div className="transformation-photo">
                <img
                  src={programs[0]?.image}
                  alt="An athlete progressing in strength training"
                  loading="lazy"
                />
                <span className="text-primary">The progress</span>
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground mt-3">
              Every journey is different. Training imagery; individual results vary.
            </p>
          </div>
          {t && (
            <div aria-live="polite">
              <div className="flex text-primary gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <blockquote className="quote">“{t.quote}”</blockquote>
              <div className="flex items-center gap-12 justify-between">
                <div className="flex items-center gap-3">
                  <span className="rounded-full w-10 h-10 flex items-center justify-center bg-secondary text-primary text-xs">
                    {t.initials}
                  </span>
                  <div>
                    <strong className="text-xs">{t.name}</strong>
                    <p className="text-[10px] text-muted-foreground mt-1">{t.detail}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setIndex((index + testimonials.length - 1) % testimonials.length)
                    }
                  >
                    <ChevronLeft />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Next testimonial"
                    onClick={() => setIndex((index + 1) % testimonials.length)}
                  >
                    <ChevronRight />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
export function Pricing({ onChoose }: { onChoose: (plan: string) => void }) {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="section" id="pricing">
      <Reveal className="shell">
        <div className="text-center mb-12">
          <div className="eyebrow justify-center">Invest in yourself</div>
          <h2 className="section-title">
            Your ambition. <span className="text-primary">Your membership.</span>
          </h2>
          <p className="section-copy mx-auto mt-4">
            Choose your starting point. We’ll help you go further.
          </p>
          <div className="flex justify-center items-center gap-3 mt-6 flex-wrap">
            <div className="segmented">
              <Button
                variant={!yearly ? "default" : "ghost"}
                aria-pressed={!yearly}
                onClick={() => setYearly(false)}
              >
                Monthly
              </Button>
              <Button
                variant={yearly ? "default" : "ghost"}
                aria-pressed={yearly}
                onClick={() => setYearly(true)}
              >
                Yearly
              </Button>
            </div>
            <span className="text-primary text-[10px] font-semibold">SAVE 20% YEARLY</span>
          </div>
        </div>
        <div className="pricing-grid">
          {plans.map((p) => (
            <article key={p.name} className={`price-card ${p.featured ? "featured" : ""}`}>
              {p.featured && (
                <div className="popular">
                  <Zap size={11} className="inline mr-1" /> Most popular
                </div>
              )}
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="price">
                ${membershipPrice(p.price, yearly)}
                <span> / month</span>
              </div>
              <p className="text-[10px]">
                {yearly
                  ? `$${(membershipPrice(p.price, true) * 12).toFixed(2)} billed annually`
                  : "Billed monthly"}
              </p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={p.featured ? "hero" : "outline"}
                className="w-full"
                onClick={() => onChoose(p.name)}
              >
                Choose {p.name} <ArrowRight />
              </Button>
            </article>
          ))}
        </div>
        <p className="text-center text-[10px] text-muted-foreground mt-7">
          Your journey starts with a visit. Ask our team about membership terms before joining.
        </p>
      </Reveal>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="section section-alt" id="faq">
      <Reveal className="shell faq-grid">
        <div>
          <div className="eyebrow">Good questions. Clear answers.</div>
          <h2 className="section-title">
            Let’s clear
            <br />
            <span className="text-primary">things up.</span>
          </h2>
          <p className="section-copy mt-5">
            Still wondering about something?
            <br />
            Our team is always happy to help.
          </p>
          <Button variant="link" asChild className="px-0 mt-3">
            <a href="#contact">
              Talk to us <ArrowUpRight />
            </a>
          </Button>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary>
                {q}
                <Plus />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export function Contact({
  plan,
  booking,
  onPlanChange,
}: {
  plan: string;
  booking: string;
  onPlanChange: (value: string) => void;
}) {
  const [values, setValues] = useState({ name: "", email: "", phone: "", goal: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  function field(
    name: "name" | "email" | "phone" | "goal",
    label: string,
    placeholder: string,
    type = "text",
  ) {
    return (
      <label className="field">
        {label}
        <input
          type={type}
          aria-label={label}
          value={values[name]}
          placeholder={placeholder}
          onChange={(e) => {
            setValues({ ...values, [name]: e.target.value });
            setSuccess(false);
          }}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
        />
        {errors[name] && (
          <span id={`${name}-error`} className="error">
            {errors[name]}
          </span>
        )}
      </label>
    );
  }
  return (
    <section className="section" id="contact">
      <Reveal className="shell contact-grid">
        <div>
          <div className="eyebrow">Your next chapter starts here</div>
          <h2 className="section-title">
            Stop waiting.
            <br />
            <span className="text-primary">Start becoming.</span>
          </h2>
          <p className="section-copy mt-5">
            You don’t have to have it all figured out. Just take the first step. Tell us your goals
            and find your place at Xourelm.
          </p>
          <div className="contact-info">
            <MapPin />
            <div>
              <strong>Find your Xourelm</strong>
              <p>Gym address to be confirmed</p>
            </div>
          </div>
          <div className="contact-info">
            <Clock3 />
            <div>
              <strong>Train on your terms</strong>
              <p>
                Member access: 24/7
                <br />
                Staffed hours: to be confirmed
              </p>
            </div>
          </div>
          <div className="map-placeholder" aria-label="Gym location map placeholder">
            <span className="map-pin">
              <MapPin className="text-primary" size={20} /> Xourelm · Location coming soon
            </span>
          </div>
        </div>
        <form
          className="contact-form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const next = validateJoin(values);
            setErrors(next);
            setSuccess(Object.keys(next).length === 0);
          }}
        >
          {booking && (
            <div className="text-xs text-primary border border-primary/30 rounded-md p-3">
              Selected class: {booking}
            </div>
          )}
          <div className="field-row">
            {field("name", "Full name", "Your full name")}
            {field("email", "Email address", "you@example.com", "email")}
          </div>
          <div className="field-row">
            {field("phone", "Phone number (optional)", "Your phone number", "tel")}
            <label className="field">
              Interested in
              <select value={plan} onChange={(e) => onPlanChange(e.target.value)}>
                <option>Free Trial</option>
                {plans.map((p) => (
                  <option key={p.name}>{p.name}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="field">
            What’s your goal?
            <textarea
              rows={4}
              placeholder="Build strength, feel better, find my routine..."
              value={values.goal}
              onChange={(e) => {
                setValues({ ...values, goal: e.target.value });
                setSuccess(false);
              }}
              aria-invalid={!!errors["goal"]}
              aria-describedby={errors["goal"] ? "goal-error" : undefined}
            />
            {errors["goal"] && (
              <span className="error" id="goal-error">
                {errors["goal"]}
              </span>
            )}
          </label>
          <Button variant="hero" type="submit" className="h-12">
            Let’s get started <ArrowRight />
          </Button>
          <p className="text-[10px] text-muted-foreground">No pressure. Just possibilities.</p>
          {success && (
            <div
              role="status"
              className="p-4 rounded-md border border-success/30 text-success text-xs leading-relaxed"
            >
              <Check className="inline mr-2" size={16} />
              You’re ready, {values.name.split(" ")[0]}! Your details are valid. This preview does
              not send requests; contact the gym to confirm your visit.
            </div>
          )}
        </form>
      </Reveal>
    </section>
  );
}
