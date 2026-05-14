"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Lottie from "lottie-react";
import * as THREE from "three";
import {
  Award,
  BookOpen,
  Camera,
  ChevronDown,
  Facebook,
  Gift,
  Globe2,
  HeartHandshake,
  Instagram,
  Lightbulb,
  MessageCircle,
  Mic2,
  Palette,
  Rocket,
  Sparkles,
  UsersRound,
  type LucideIcon
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WHATSAPP_LINK = "https://wa.me/201158599353";
const PHONE_LINK = "tel:+201158599353";

const pulseLottie = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 120,
  h: 120,
  nm: "resalaa-pulse",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "pulse",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [60, 60, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [72, 72, 100], e: [118, 118, 100] },
            { t: 45, s: [118, 118, 100], e: [72, 72, 100] },
            { t: 90, s: [72, 72, 100] }
          ]
        }
      },
      shapes: [
        { ty: "el", p: { a: 0, k: [0, 0] }, s: { a: 0, k: [64, 64] }, nm: "ellipse" },
        {
          ty: "fl",
          c: { a: 0, k: [0.886, 0.106, 0.137, 1] },
          o: {
            a: 1,
            k: [
              { t: 0, s: [18], e: [54] },
              { t: 45, s: [54], e: [18] },
              { t: 90, s: [18] }
            ]
          },
          nm: "fill"
        }
      ],
      ip: 0,
      op: 90,
      st: 0,
      bm: 0
    }
  ]
};

const stats = [
  { value: 5000, suffix: "+", label: "طالب" },
  { value: 120, suffix: "+", label: "متطوع" },
  { value: 10, suffix: "+", label: "سنوات تأثير" },
  { value: 15, suffix: "+", label: "جامعة ومدرسة" }
];

const benefits: Array<{ icon: LucideIcon; title: string; text: string; tone: string }> = [
  {
    icon: Gift,
    title: "هدايا وجوائز",
    text: "طول السنة فيه مسابقات ومفاجآت للمتطوعين المميزين.",
    tone: "from-rose-500/30 to-red-500/5"
  },
  {
    icon: Award,
    title: "شهادات تقدير",
    text: "شهادات مشاركة تفيدك في الـ CV والحياة العملية.",
    tone: "from-sky-400/24 to-white/5"
  },
  {
    icon: UsersRound,
    title: "يوم عائلي",
    text: "خروجات وأنشطة وأجواء حلوة تخليك تحب المكان والناس.",
    tone: "from-emerald-400/22 to-white/5"
  },
  {
    icon: Rocket,
    title: "تطوير الشخصية",
    text: "ثقة بالنفس، تواصل، قيادة، وتنظيم في تجربة حقيقية.",
    tone: "from-red-500/28 to-cyan-300/8"
  },
  {
    icon: HeartHandshake,
    title: "صحاب وذكريات",
    text: "هتقابل ناس شبهك وتعيش تفاصيل تفضل فاكرها.",
    tone: "from-fuchsia-400/20 to-red-500/8"
  },
  {
    icon: Globe2,
    title: "تأثير حقيقي",
    text: "ممكن تكون سبب في تغيير حياة حد، حتى بكلمة واحدة.",
    tone: "from-amber-300/18 to-white/5"
  }
];

const committees: Array<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: BookOpen, title: "التدريس", text: "شرح، متابعة، وبناء ثقة طالب محتاج فرصة." },
  { icon: Mic2, title: "التنظيم", text: "إدارة اليوم، استقبال الناس، وتحريك التجربة بسلاسة." },
  { icon: Palette, title: "الميديا والتصميم", text: "هوية، محتوى، وحكايات بتوصل أثر رسالة." },
  { icon: Camera, title: "التصوير والمونتاج", text: "توثيق لحظات حقيقية بصورة تحسّس الناس بالمعنى." },
  { icon: Lightbulb, title: "التطوير والأفكار", text: "أفكار جديدة تخلي التجربة أقوى وأقرب للناس." }
];

const gallery = [
  { title: "لحظات تعليم", label: "Teaching", position: "0% center" },
  { title: "تنظيم وناس", label: "Events", position: "20% center" },
  { title: "ميديا وإبداع", label: "Media", position: "41% center" },
  { title: "يوم عائلي", label: "Family", position: "61% center" },
  { title: "هدايا وفرحة", label: "Gifts", position: "80% center" },
  { title: "أفكار بتكبر", label: "Ideas", position: "100% center" }
];

const navItems = ["التجربة", "المميزات", "اللجان", "الأثر"];

export function ResalaaLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [spotlight, setSpotlight] = useState({ x: "50%", y: "50%" });

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 2700);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setLoading(false);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 70, opacity: 0, filter: "blur(18px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%"
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        const amount = Number(element.dataset.parallax || 60);
        gsap.to(element, {
          y: -amount,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((element) => {
        const target = Number(element.dataset.count || 0);
        const suffix = element.dataset.suffix || "";
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true
          },
          onUpdate: () => {
            element.textContent = `${suffix}${Math.round(counter.value).toLocaleString("ar-EG")}`;
          }
        });
      });

      gsap.to("[data-story-line]", {
        opacity: 1,
        y: 0,
        stagger: 0.22,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-story]",
          start: "top 65%"
        }
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    setSpotlight({
      x: `${(event.clientX / window.innerWidth) * 100}%`,
      y: `${(event.clientY / window.innerHeight) * 100}%`
    });
  };

  return (
    <main
      ref={rootRef}
      className="spotlight relative isolate min-h-screen overflow-hidden bg-resalaa-midnight text-resalaa-white"
      style={{ "--x": spotlight.x, "--y": spotlight.y } as CSSProperties}
      onPointerMove={handlePointerMove}
    >
      <ScrollProgress />
      <CustomCursor />
      <IntroLoader loading={loading} />
      <AmbientBackground />
      <Navbar />
      <Hero />
      <AboutExperience />
      <WhyJoin />
      <Committees />
      <Storytelling />
      <GalleryExperience />
      <FinalCTA />
      <Footer />
      <MobileCTA />
    </main>
  );
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/12 bg-white/[0.065] px-4 py-3 shadow-navy-glow backdrop-blur-2xl">
        <a href="#" className="group flex items-center gap-3" aria-label="دروس تقوية رسالة">
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-glow">
            <Image
              src="/assets/resalaa-logo-transparent.png"
              alt="شعار دروس تقوية رسالة"
              width={48}
              height={48}
              className="h-10 w-10 object-contain transition-transform duration-500 group-hover:scale-110"
              priority
            />
          </span>
          <span className="hidden text-right leading-tight sm:block">
            <span className="block text-base font-black">دروس تقوية</span>
            <span className="block text-sm font-black text-resalaa-red">رسالة</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/15 p-1 lg:flex">
          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#section-${index + 1}`}
              className={cn(buttonVariants({ variant: "ghost" }), "h-10 px-4")}
              data-cursor="magnetic"
            >
              {item}
            </a>
          ))}
        </div>

        <MagneticLink href={WHATSAPP_LINK} className="py-3" ariaLabel="انضم الآن عبر واتساب">
          <MessageCircle className="h-5 w-5" />
          انضم الآن
        </MagneticLink>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32 sm:px-6 lg:px-10">
      <HeroParticles />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-resalaa-midnight to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 2.4, duration: 0.9, ease: "easeOut" }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-sm font-bold text-white/80 backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-resalaa-red" />
            تجربة تعليمية تطوعية بحجم حركة
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.55, duration: 1, ease: "easeOut" }}
            className="hero-title text-balance text-5xl font-black leading-[1.1] text-white sm:text-6xl lg:text-7xl"
          >
            مش مجرد تطوع…
            <span className="mt-3 block bg-gradient-to-l from-white via-white to-red-200 bg-clip-text text-transparent">
              دي تجربة هتغيّرك فعلًا
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.75, duration: 0.9, ease: "easeOut" }}
            className="mt-7 max-w-2xl text-xl font-semibold leading-9 text-white/72"
          >
            إحنا مش بندوّر على مدرسين بس… إحنا بندوّر على ناس عندها طاقة، شغف، وحب تساعد غيرها.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.95, duration: 0.8, ease: "easeOut" }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticLink href={WHATSAPP_LINK} size="lg" ariaLabel="انضم للرسالة عبر واتساب">
              <MessageCircle className="h-5 w-5" />
              انضم للرسالة
            </MagneticLink>
            <MagneticLink href="#section-1" variant="glass" size="lg" ariaLabel="اكتشف التجربة">
              اكتشف التجربة
              <ChevronDown className="h-5 w-5" />
            </MagneticLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 2.5, duration: 1.1, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
          data-parallax="48"
        >
          <div className="absolute inset-10 rounded-full bg-resalaa-red/20 blur-3xl" />
          <div className="absolute -right-8 top-10 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />
          <motion.div
            animate={{ y: [0, -18, 0], rotateY: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="glass relative mx-auto flex aspect-square max-w-md items-center justify-center rounded-[2rem] p-8"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/16 via-transparent to-resalaa-red/14" />
            <Image
              src="/assets/resalaa-logo-transparent.png"
              alt="شعار دروس تقوية رسالة"
              width={520}
              height={520}
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_30px_70px_rgba(0,0,0,0.45)]"
              priority
            />
            <span className="absolute left-8 top-8 h-2 w-24 rounded-full bg-resalaa-red shadow-glow" />
            <span className="absolute bottom-10 right-8 h-1.5 w-28 rounded-full bg-white/50" />
          </motion.div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-10 sm:left-0 sm:right-0 sm:mt-0">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 28, rotateX: 20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 3.05 + index * 0.1, duration: 0.75, ease: "easeOut" }}
                className="glass rounded-2xl px-5 py-4 text-center"
              >
                <div
                  className="text-2xl font-black text-white"
                  data-count={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.suffix}٠
                </div>
                <div className="mt-1 text-sm font-bold text-white/62">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutExperience() {
  const lines = ["مش مهم خبرتك قد إيه.", "المهم يكون عندك استعداد تتعلم، تساعد، وتكون جزء من حاجة حقيقية.", "في رسالة… إحنا بنبني ناس قبل أي حاجة."];

  return (
    <section id="section-1" className="relative px-4 py-28 sm:px-6 lg:px-10">
      <SectionGlow />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div data-reveal>
          <p className="mb-4 text-sm font-black text-resalaa-red">التجربة</p>
          <h2 className="text-balance text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            هنا… هتحس إن ليك قيمة
          </h2>
          <p className="mt-6 text-lg font-semibold leading-9 text-white/68">
            المكان مش بيستنى حد كامل. المكان بيبنيك معاه، خطوة بخطوة، وسط ناس عندها نفس الحماس ونفس الإحساس بالمسؤولية.
          </p>
        </div>

        <div className="relative">
          <div className="absolute right-8 top-0 h-full w-px bg-gradient-to-b from-transparent via-resalaa-red/70 to-transparent" />
          {lines.map((line) => (
            <motion.div
              key={line}
              data-reveal
              whileHover={{ x: -8, scale: 1.015 }}
              className="glass relative mb-5 rounded-3xl p-6 pr-12"
            >
              <span className="absolute right-5 top-8 h-3 w-3 rounded-full bg-resalaa-red shadow-glow" />
              <span className="text-xl font-black leading-9 text-white/90">{line}</span>
              <div className="mt-4 h-px w-full bg-gradient-to-l from-white/30 via-resalaa-red/40 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyJoin() {
  return (
    <section id="section-2" className="relative px-4 py-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="ليه تنضم؟"
          title="المميزات مش هدايا بس… دي تجربة بتكبرك"
          text="كل تفصيلة معمولة عشان المتطوع يحس إنه جزء من مكان راق، حي، ومليان معنى."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit, index) => (
            <TiltCard key={benefit.title} className="min-h-64" delay={index * 0.05}>
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80", benefit.tone)} />
              <div className="relative z-10">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/16 bg-white/10 text-white shadow-glow">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-black">{benefit.title}</h3>
                <p className="mt-4 text-base font-semibold leading-8 text-white/66">{benefit.text}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Committees() {
  return (
    <section id="section-3" className="relative px-4 py-28 sm:px-6 lg:px-10">
      <SectionGlow align="left" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="اللجان"
          title="اختار المساحة اللي شبهك"
          text="كل لجنة شكلها مختلف، بس كلهم بيصبّوا في نفس الفكرة: طالب أقوى، ومتطوع أقوى."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {committees.map((committee, index) => (
            <motion.article
              key={committee.title}
              data-reveal
              whileHover={{ y: -12, rotateX: 8, rotateY: index % 2 ? -7 : 7 }}
              className="group relative min-h-80 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.055] p-5 backdrop-blur-2xl"
            >
              <div className="absolute inset-px rounded-3xl bg-gradient-to-br from-white/16 via-transparent to-resalaa-red/18 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-resalaa-red/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-l from-transparent via-white/45 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-3xl border border-white/14 bg-black/20 text-resalaa-red shadow-glow">
                    <committee.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-black">{committee.title}</h3>
                  <p className="mt-4 text-sm font-semibold leading-7 text-white/62">{committee.text}</p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs font-black text-white/42">
                  <span className="h-1.5 w-1.5 rounded-full bg-resalaa-red" />
                  RESALAA UNIT
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Storytelling() {
  return (
    <section id="section-4" data-story className="clip-diagonal relative overflow-hidden px-4 py-36 sm:px-6 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,27,35,0.22),transparent_34rem),linear-gradient(180deg,rgba(2,8,23,0.96),rgba(7,31,79,0.88))]" />
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.08)_45%,transparent_60%)]" />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p data-story-line className="translate-y-8 text-sm font-black text-resalaa-red opacity-0">
          لحظة ممكن تبان بسيطة
        </p>
        <h2
          data-story-line
          className="mx-auto mt-6 max-w-4xl translate-y-10 text-balance text-4xl font-black leading-tight opacity-0 sm:text-6xl"
        >
          “ممكن كلمة منك… تغيّر حياة حد بالكامل”
        </h2>
        <div className="mx-auto mt-10 grid max-w-3xl gap-3 text-2xl font-black leading-10 text-white/80 sm:text-3xl">
          {["كل درس.", "كل مساعدة.", "كل لحظة.", "بتسيب أثر أكبر مما تتخيل."].map((line) => (
            <span key={line} data-story-line className="translate-y-10 opacity-0">
              {line}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryExperience() {
  const repeated = useMemo(() => [...gallery, ...gallery], []);

  return (
    <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="المشهد من جوه"
          title="أيام، ضحك، تعب، وذكريات بتفضل"
          text="لقطات سينمائية من روح التجربة: تعليم، تنظيم، أنشطة، فرحة، وناس بتصنع أثر."
        />
      </div>

      <div className="gallery-mask mt-14 overflow-hidden">
        <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused]">
          {repeated.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="group relative h-[25rem] w-72 shrink-0 overflow-hidden rounded-3xl border border-white/12 bg-white/[0.055] shadow-navy-glow sm:w-96"
              data-cursor="magnetic"
            >
              <Image
                src="/generated/resalaa-gallery-strip.png"
                alt={item.title}
                fill
                sizes="(max-width: 640px) 288px, 384px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ objectPosition: item.position }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-resalaa-midnight via-resalaa-midnight/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/12 bg-black/30 p-5 backdrop-blur-xl">
                <p className="text-xs font-black uppercase text-resalaa-red">{item.label}</p>
                <h3 className="mt-2 text-2xl font-black">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative min-h-[86vh] overflow-hidden px-4 py-32 sm:px-6 lg:px-10">
      <div className="absolute -right-28 top-20 h-80 w-80 rounded-full bg-resalaa-red/28 blur-3xl" />
      <div className="absolute -left-28 bottom-12 h-96 w-96 rounded-full bg-cyan-300/12 blur-3xl" />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <div data-reveal className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-white/16 bg-white/10 shadow-glow backdrop-blur-xl">
          <Lottie animationData={pulseLottie} loop className="h-28 w-28" />
        </div>
        <h2 data-reveal className="text-balance text-5xl font-black leading-tight sm:text-7xl">
          مستني إيه؟
          <span className="mt-4 block text-resalaa-red">انضم لرسالة الآن</span>
        </h2>
        <p data-reveal className="mt-8 max-w-3xl text-xl font-semibold leading-9 text-white/70">
          تعالى وابدأ تجربة هتضيفلك صحاب، ذكريات، مهارات، وتأثير حقيقي.
        </p>
        <div data-reveal className="mt-10 flex flex-col items-center gap-5">
          <MagneticLink href={WHATSAPP_LINK} size="lg" className="animate-pulse" ariaLabel="ابدأ رحلتك عبر واتساب">
            <Sparkles className="h-5 w-5" />
            ابدأ رحلتك
          </MagneticLink>
          <a
            href={PHONE_LINK}
            className="group flex items-center gap-3 rounded-full border border-resalaa-red/45 bg-white/[0.06] px-6 py-4 text-lg font-black text-white shadow-glow backdrop-blur-2xl transition hover:-translate-y-1 hover:border-white/45"
            data-cursor="magnetic"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-resalaa-red">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span>
              للتواصل والانضمام:
              <span className="mr-2 inline-block dir-ltr text-left" dir="ltr">
                +20 115 859 9353
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 px-4 py-10 sm:px-6 lg:px-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-resalaa-red to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/resalaa-logo-transparent.png"
            alt="شعار دروس تقوية رسالة"
            width={56}
            height={56}
            className="h-14 w-14 rounded-2xl bg-white object-contain p-1"
          />
          <div>
            <p className="text-lg font-black">دروس تقوية رسالة</p>
            <p className="text-sm font-bold text-white/52">الجمعية - تعليم يصنع أثر</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a className={cn(buttonVariants({ variant: "glass", size: "icon" }), "h-11 w-11")} href="#" aria-label="Facebook">
            <Facebook className="h-5 w-5" />
          </a>
          <a className={cn(buttonVariants({ variant: "glass", size: "icon" }), "h-11 w-11")} href="#" aria-label="Instagram">
            <Instagram className="h-5 w-5" />
          </a>
          <a className="text-sm font-black text-white/70 transition hover:text-white" href={PHONE_LINK} dir="ltr">
            +20 115 859 9353
          </a>
        </div>

        <p className="text-sm font-bold text-white/45">© 2026 حقوق النشر محفوظة</p>
      </div>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div data-reveal className="max-w-3xl">
      <p className="mb-4 text-sm font-black text-resalaa-red">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-black leading-tight sm:text-5xl">{title}</h2>
      <p className="mt-5 text-lg font-semibold leading-9 text-white/66">{text}</p>
    </div>
  );
}

function TiltCard({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [9, -9]);
  const rotateY = useTransform(x, [-80, 80], [-9, 9]);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });

  const handleMove = (event: ReactMouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  };

  return (
    <motion.article
      data-reveal
      data-cursor="magnetic"
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX: springX, rotateY: springY }}
      transition={{ delay }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.055] p-7 backdrop-blur-2xl [transform-style:preserve-3d]",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-white/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute -left-16 -top-16 h-44 w-44 rounded-full bg-resalaa-red/18 blur-3xl transition-transform duration-700 group-hover:scale-150" />
      {children}
    </motion.article>
  );
}

function MagneticLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
  ariaLabel
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "glass" | "ghost";
  size?: "default" | "lg";
  className?: string;
  ariaLabel?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMove = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.28);
  };

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      data-cursor="magnetic"
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      className={cn(buttonVariants({ variant, size }), "group magnetic-area", className)}
    >
      {children}
    </motion.a>
  );
}

function IntroLoader({ loading }: { loading: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={loading ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-resalaa-midnight"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,27,35,0.25),transparent_28rem)]" />
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.82, rotateX: 24, opacity: 0 }}
          animate={{ scale: 1, rotateX: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative h-52 w-52 rounded-[2rem] border border-white/12 bg-white p-4 shadow-glow"
        >
          <Image src="/assets/resalaa-logo-transparent.png" alt="شعار دروس تقوية رسالة" fill className="object-contain p-5" priority />
          <motion.span
            initial={{ x: "120%" }}
            animate={{ x: "-140%" }}
            transition={{ delay: 0.7, duration: 1.15, ease: "easeInOut" }}
            className="absolute inset-y-0 w-16 -skew-x-12 bg-resalaa-red/35 blur-md"
          />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.8 }}
          className="mt-8 text-3xl font-black"
        >
          رسالة تصنع الأثر
        </motion.p>
      </div>
    </motion.div>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? scrollTop / height : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed left-0 top-0 z-[70] h-1 w-full bg-white/5">
      <div className="h-full bg-gradient-to-l from-resalaa-red via-white to-cyan-200" style={{ width: `${progress * 100}%` }} />
    </div>
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring || !window.matchMedia("(pointer: fine)").matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let ringX = x;
    let ringY = y;
    let active = false;

    const move = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      active = Boolean((event.target as HTMLElement).closest("a,button,[data-cursor='magnetic']"));
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${active ? 1.9 : 1})`;
      cursor.style.opacity = "1";
    };

    const tick = () => {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${active ? 1.45 : 1})`;
      requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    tick();

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={ringRef} className="pointer-events-none fixed left-0 top-0 z-[75] hidden h-12 w-12 rounded-full border border-white/25 mix-blend-screen transition-transform duration-200 md:block" />
      <div ref={cursorRef} className="pointer-events-none fixed left-0 top-0 z-[76] hidden h-3 w-3 rounded-full bg-resalaa-red opacity-0 shadow-glow transition-[opacity,transform] duration-150 md:block" />
    </>
  );
}

function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, 1, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = window.innerWidth < 768 ? 260 : 620;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const red = new THREE.Color("#E21B23");
    const white = new THREE.Color("#F8FAFC");
    const cyan = new THREE.Color("#67E8F9");

    for (let index = 0; index < particleCount; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 10;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 5;
      const color = index % 9 === 0 ? red : index % 5 === 0 ? cyan : white;
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const lightGeometry = new THREE.TorusGeometry(1.8, 0.005, 16, 140);
    const lightMaterial = new THREE.MeshBasicMaterial({ color: "#E21B23", transparent: true, opacity: 0.18 });
    const ring = new THREE.Mesh(lightGeometry, lightMaterial);
    ring.rotation.x = Math.PI / 2.8;
    ring.position.z = -0.5;
    scene.add(ring);

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      particles.rotation.y += 0.0009;
      particles.rotation.x = Math.sin(Date.now() * 0.00022) * 0.08;
      ring.rotation.z += 0.0018;
      renderer.render(scene, camera);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      lightGeometry.dispose();
      lightMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" aria-hidden="true" />;
}

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, -60, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-8rem] top-20 h-96 w-96 rounded-full bg-resalaa-red/18 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -60, 0], y: [0, 80, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-cyan-300/10 blur-3xl"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.08),transparent_28rem)]" />
    </div>
  );
}

function SectionGlow({ align = "right" }: { align?: "right" | "left" }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute top-1/4 h-72 w-72 rounded-full bg-resalaa-red/18 blur-3xl",
        align === "right" ? "-right-20" : "-left-20"
      )}
    />
  );
}

function MobileCTA() {
  return (
    <a
      href={WHATSAPP_LINK}
      className="fixed bottom-4 left-4 right-4 z-50 flex items-center justify-center gap-2 rounded-full bg-resalaa-red px-5 py-4 text-base font-black text-white shadow-glow sm:hidden"
    >
      <MessageCircle className="h-5 w-5" />
      ابدأ رحلتك
    </a>
  );
}
