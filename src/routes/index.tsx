import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Dumbbell,
  Facebook,
  Instagram,
  Menu,
  Star,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { brand, navigation, trainers } from "@/data/gym";
import {
  BMICalculator,
  Contact,
  FAQ,
  Features,
  Pricing,
  Programs,
  Schedule,
  Stats,
  Testimonials,
  Trainers,
} from "@/sections/fitness-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Xourelm | Strength Without Limits" },
      {
        name: "description",
        content:
          "Forge your strongest self at Xourelm. Explore strength training, HIIT, boxing, yoga, expert coaching, and memberships built for your goals.",
      },
      { name: "author", content: "Xourelm" },
      { property: "og:title", content: "Xourelm | Strength Without Limits" },
      {
        property: "og:description",
        content:
          "A stronger body. A stronger mindset. Discover your next chapter at Xourelm fitness.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
function Wordmark() {
  return (
    <span className="wordmark">
      <Dumbbell className="brand-icon" size={26} strokeWidth={2.7} />
      {brand.name}
      <span className="text-primary text-xs self-start mt-2">®</span>
    </span>
  );
}
function Index() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [credit, setCredit] = useState(false);
  const [plan, setPlan] = useState("Free Trial");
  const [booking, setBooking] = useState("");
  const [newsletter, setNewsletter] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, reduced ? 0 : 130]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 25);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(
              entry.target.id === "home"
                ? "Home"
                : entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1),
            );
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    navigation.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [menu]);
  function choose(value: string) {
    setPlan(value);
    document.getElementById("contact")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  function book(value: string) {
    setBooking(value);
    choose("Free Trial");
  }
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-primary focus:text-primary-foreground focus:p-4"
        href="#main"
      >
        Skip to content
      </a>
      <header className={`site-nav ${scrolled || menu ? "scrolled" : ""}`}>
        <div className="shell nav-inner">
          <a href="#home" aria-label="Xourelm home" onClick={() => setMenu(false)}>
            <Wordmark />
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            {navigation.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                className={active === n ? "active" : ""}
                aria-current={active === n ? "location" : undefined}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="nav-join">
            <Button variant="hero" size="sm" asChild>
              <a href="#contact">
                Join now <ArrowUpRight />
              </a>
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, x: reduced ? 0 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduced ? 0 : 40 }}
          >
            {navigation.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                onClick={() => setMenu(false)}
                className={active === n ? "text-primary" : ""}
              >
                {n}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
      <main id="main">
        <section className="hero" id="home">
          <motion.img
            className="hero-photo"
            src={brand.hero}
            alt="A fully equipped Xourelm training floor with dumbbells and strength machines"
            style={{ y: heroY }}
            fetchPriority="high"
          />
          <div className="shell hero-content">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="hero-kicker">
                <i /> XOURELM FITNESS · BUILT FOR MORE
              </div>
              <h1>
                Forge your
                <br />
                <span>strongest</span> self.
              </h1>
              <p className="hero-description">
                More than a workout. A mindset.
                <br />
                Expert coaching. Relentless energy. A community that
                <br className="hidden sm:block" /> pushes you to become everything you can be.
              </p>
              <div className="hero-actions">
                <Button variant="hero" size="lg" asChild>
                  <a href="#contact" onClick={() => setPlan("Free Trial")}>
                    Start free trial <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <a href="#programs">
                    Explore programs <ArrowRight />
                  </a>
                </Button>
              </div>
              <div className="hero-proof">
                <div className="avatar-stack">
                  {trainers.slice(0, 3).map((t) => (
                    <img key={t.name} src={t.image} alt="" />
                  ))}
                </div>
                <div className="ml-2">
                  <div className="flex gap-0.5 text-primary mb-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={10} fill="currentColor" />
                    ))}
                  </div>
                  <span>
                    Join <strong className="text-foreground">5,000+</strong> people rewriting their
                    limits.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="hero-side">EST. 2016 · STRENGTH WITHOUT LIMITS</div>
          <a href="#why" className="hero-scroll">
            Discover your potential <ArrowDown size={16} />
          </a>
        </section>
        <Stats />
        <Features />
        <Programs />
        <Schedule onBook={book} />
        <Trainers />
        <BMICalculator />
        <Testimonials />
        <Pricing onChoose={choose} />
        <FAQ />
        <Contact plan={plan} booking={booking} onPlanChange={setPlan} />
      </main>
      <footer className="footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <Wordmark />
              <p className="mt-4 max-w-60">
                Strength isn’t given. It’s built.
                <br />
                Build yours with a community that believes in more.
              </p>
              <div className="flex gap-3 mt-5">
                <a
                  href={brand.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="Xourelm on Facebook"
                >
                  <Facebook size={14} />
                </a>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Xourelm social details"
                  onClick={() => setCredit(true)}
                >
                  <Instagram size={15} />
                </Button>
              </div>
            </div>
            <div>
              <h4>THE GYM</h4>
              <div className="footer-links">
                {["Programs", "Schedule", "Trainers", "Pricing"].map((n) => (
                  <a href={`#${n.toLowerCase()}`} key={n}>
                    {n}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4>GET STARTED</h4>
              <div className="footer-links">
                <a href="#contact">Free trial</a>
                <a href="#contact">Contact us</a>
                <a href="#faq">FAQs</a>
                <a href="#bmi">BMI calculator</a>
              </div>
            </div>
            <div>
              <h4>A LITTLE EXTRA MOTIVATION</h4>
              <p>
                Training insights. Community stories.
                <br />A stronger week starts in your inbox.
              </p>
              <form
                className="newsletter"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
              >
                <input
                  aria-label="Newsletter email"
                  type="email"
                  required
                  placeholder="Your email address"
                  value={newsletter}
                  onChange={(e) => {
                    setNewsletter(e.target.value);
                    setSubscribed(false);
                  }}
                />
                <Button
                  type="submit"
                  variant="hero"
                  size="icon"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight />
                </Button>
              </form>
              {subscribed && (
                <p role="status" className="text-primary mt-2">
                  Email validated. Newsletter delivery isn’t connected yet.
                </p>
              )}
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © 2026 {brand.name}. All rights reserved. <span className="mx-1">|</span> Designed
              &amp; Developed by{" "}
              <Button variant="link" className="credit" onClick={() => setCredit(true)}>
                Xourelm
              </Button>
            </span>
            <span>BUILT WITH PURPOSE. POWERED BY YOU.</span>
          </div>
        </div>
      </footer>
      <Button variant="ghost" className="built-badge" onClick={() => setCredit(true)}>
        <Code2 size={12} /> Built by <span className="text-primary">Xourelm</span>
      </Button>
      <Dialog open={credit} onOpenChange={setCredit}>
        <DialogContent>
          <Code2 className="text-primary" size={32} />
          <DialogTitle className="font-display text-3xl">Crafted by Xourelm</DialogTitle>
          <DialogDescription>Web Developer &amp; Security Enthusiast</DialogDescription>
          <Button variant="hero" asChild>
            <a href={brand.portfolio} target="_blank" rel="noopener noreferrer">
              Connect on Facebook <ArrowUpRight />
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
