"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, CircleHelp,
  ClipboardList, Clock3, CreditCard, Globe2, Headphones, Layers3, Menu,
  MessageCircle, Play, ShieldCheck, Sparkles, Stethoscope, Users, Wallet,
  X, BarChart3, Image as ImageIcon, Building2, CheckCircle2, Mail, Phone
} from "lucide-react";
import { supabase } from "@/lib/supabase";

type Lang = "en" | "ar";
const copy = {
  en: {
    nav: ["Platform", "Features", "How it works", "Pricing", "FAQ"],
    login: "Client login", demo: "Book a demo",
    eyebrow: "THE OPERATING SYSTEM FOR HAIR CLINICS",
    heroA: "Run your clinic.", heroB: "Not your paperwork.",
    heroP: "One connected workspace for patient journeys, hair transplant operations, appointments, teams and clinic finances.",
    explore: "Explore the platform", watch: "See how it works",
    trusted: "BUILT FOR THE WAY HAIR CLINICS WORK",
    overview: "Everything your clinic needs. In one place.",
    overviewP: "Replace disconnected spreadsheets and scattered conversations with a clear, consistent way to run your clinic.",
    features: "A connected platform for every team.",
    featuresP: "Give every role the tools and visibility they need, while keeping your clinic's information organized.",
    workflow: "From first inquiry to follow-up.",
    workflowP: "Keep every step connected, so your team can focus on patients and great care.",
    steps: ["Capture the inquiry", "Plan the patient journey", "Coordinate the procedure", "Track performance"],
    stepsText: ["Collect new leads and patient details in one place.", "Keep appointments, records and visits organized.", "Coordinate your team and procedure workflow.", "Understand operations and finances with clear reports."],
    pricing: "Simple plans. Clear value.",
    pricingP: "Choose the setup that fits your clinic. Final pricing is tailored to your branches, team size and requirements.",
    starter: "Essential", growth: "Professional", enterprise: "Multi-branch",
    popular: "MOST POPULAR", tailored: "TAILORED FOR YOUR CLINIC",
    contactPrice: "Request pricing", askDemo: "Book a demo",
    faqs: [
      ["Is Hair Clinic OS designed specifically for hair clinics?", "Yes. The platform is presented around the workflows of hair restoration clinics, including patient management, procedures, appointments, teams and finance."],
      ["Can we manage more than one branch?", "The platform can be configured for multi-branch operations. We will review your structure during the demo."],
      ["Can permissions differ by team member?", "Role-based access can help each team member work with the areas relevant to their responsibilities."],
      ["How do we get started?", "Book a demo and tell us about your clinic. We will walk you through the platform and discuss onboarding."],
      ["Can we migrate existing patient files?", "Migration requirements depend on the format, volume and storage location of your existing data. We can review this during consultation."]
    ],
    faqTitle: "Questions, answered.",
    ctaTitle: "Ready to bring your clinic together?",
    ctaP: "See how Hair Clinic OS can make day-to-day clinic management clearer and more connected.",
    ctaButton: "Schedule your personal demo",
    contactTitle: "Let's talk about your clinic.",
    contactP: "Tell us a little about your clinic and our team will get back to you.",
    name: "Your name", clinic: "Clinic name", email: "Work email", phone: "Phone / WhatsApp",
    branches: "Number of branches", message: "What would you like to improve?",
    send: "Send demo request", sending: "Sending...", success: "Thanks! Your request has been received.", error: "Could not submit right now. Please contact us by email or WhatsApp.",
    footerText: "The connected workspace for modern hair restoration clinics.",
    product: "Product", company: "Company", connect: "Get in touch",
    copyright: "© 2026 Hair Clinic OS. All rights reserved.",
    modules: [
      ["Patient management", "A clear patient profile, history and journey in one organized workspace.", Users],
      ["Procedure operations", "Coordinate procedure details, schedules, teams and progress.", Stethoscope],
      ["Appointments", "Keep bookings, calendars and patient visits in sync.", CalendarDays],
      ["Team & permissions", "Organize staff access around responsibilities and roles.", ShieldCheck],
      ["Finance management", "Track income, expenses and key financial activity.", Wallet],
      ["Reports & insights", "Get a clearer view of clinic activity and performance.", BarChart3],
      ["Medical files", "Keep patient documents and images organized and accessible.", ImageIcon],
      ["Multi-branch view", "Bring locations and teams into one management picture.", Building2]
    ]
  },
  ar: {
    nav: ["المنصة", "المميزات", "كيف يعمل", "الباقات", "الأسئلة الشائعة"],
    login: "دخول العملاء", demo: "احجز عرضًا تجريبيًا",
    eyebrow: "نظام التشغيل المتكامل لعيادات زراعة الشعر",
    heroA: "إدارة عيادتك.", heroB: "بشكل أذكى وأسهل.",
    heroP: "منصة واحدة لإدارة رحلة المريض وعمليات زراعة الشعر والمواعيد والفريق والحسابات، بدلًا من الأدوات المتفرقة.",
    explore: "اكتشف المنصة", watch: "شاهد كيف يعمل",
    trusted: "مصمم ليتناسب مع طريقة عمل عيادات زراعة الشعر",
    overview: "كل ما تحتاجه عيادتك. في مكان واحد.",
    overviewP: "اجمع بيانات المرضى والمواعيد والعمليات والحسابات في مساحة عمل واضحة ومنظمة.",
    features: "منصة مترابطة لكل فريق العمل.",
    featuresP: "امنح كل فرد الأدوات والصلاحيات المناسبة لدوره، مع تنظيم بيانات العيادة في مكان واحد.",
    workflow: "من أول استفسار إلى المتابعة.",
    workflowP: "اربط خطوات العمل ببعضها حتى يتمكن فريقك من التركيز على المرضى وجودة الخدمة.",
    steps: ["استقبال الاستفسار", "تنظيم رحلة المريض", "تنسيق العملية", "متابعة الأداء"],
    stepsText: ["اجمع بيانات العملاء والمرضى في مكان واحد.", "نظم المواعيد والملفات والزيارات.", "نسق مهام الفريق وخطوات العملية.", "تابع نشاط العيادة والحسابات من خلال التقارير."],
    pricing: "باقات مرنة. وقيمة واضحة.",
    pricingP: "نحدد الباقة المناسبة حسب حجم العيادة وعدد الفروع والمستخدمين واحتياجات التشغيل.",
    starter: "الأساسية", growth: "الاحترافية", enterprise: "متعددة الفروع",
    popular: "الأكثر طلبًا", tailored: "مصممة لاحتياجات عيادتك",
    contactPrice: "اطلب عرض سعر", askDemo: "احجز عرضًا تجريبيًا",
    faqs: [
      ["هل Hair Clinic OS مصمم لعيادات زراعة الشعر؟", "نعم، تم تقديم المنصة لتناسب سير العمل في عيادات زراعة الشعر، بما يشمل إدارة المرضى والعمليات والمواعيد والفريق والحسابات."],
      ["هل يمكن إدارة أكثر من فرع؟", "يمكن تهيئة النظام لإدارة عدة فروع. سنراجع هيكل العيادة واحتياجاتها أثناء العرض التجريبي."],
      ["هل يمكن تحديد صلاحيات مختلفة للموظفين؟", "يدعم النظام تنظيم الوصول حسب الأدوار والمسؤوليات، بحيث يرى كل عضو ما يحتاجه لأداء عمله."],
      ["كيف نبدأ استخدام النظام؟", "احجز عرضًا تجريبيًا وأخبرنا عن عيادتك. سنشرح المنصة ونناقش خطوات بدء الاستخدام."],
      ["هل يمكن نقل ملفات المرضى الحالية؟", "تعتمد إمكانية النقل على صيغة الملفات وحجمها ومكان تخزينها. يمكننا تقييم متطلبات النقل أثناء التواصل."]
    ],
    faqTitle: "إجابات عن الأسئلة الشائعة.",
    ctaTitle: "جاهز تجمع إدارة عيادتك في مكان واحد؟",
    ctaP: "اكتشف كيف يساعدك Hair Clinic OS على إدارة تفاصيل التشغيل اليومية بصورة أوضح.",
    ctaButton: "احجز عرضك التجريبي",
    contactTitle: "خلينا نتكلم عن عيادتك.",
    contactP: "اكتب لنا بعض التفاصيل وسيتواصل معك فريقنا.",
    name: "الاسم", clinic: "اسم العيادة", email: "البريد الإلكتروني", phone: "رقم الهاتف / واتساب",
    branches: "عدد الفروع", message: "ما الذي ترغب في تحسينه؟",
    send: "إرسال طلب العرض", sending: "جارٍ الإرسال...", success: "شكرًا لك! تم استلام طلبك.", error: "تعذر إرسال الطلب حاليًا. يمكنك التواصل معنا عبر البريد أو واتساب.",
    footerText: "مساحة العمل المتكاملة لعيادات زراعة الشعر الحديثة.",
    product: "المنتج", company: "الشركة", connect: "تواصل معنا",
    copyright: "© 2026 Hair Clinic OS. جميع الحقوق محفوظة.",
    modules: [
      ["إدارة المرضى", "ملف منظم لكل مريض يشمل البيانات والتاريخ ورحلة المتابعة.", Users],
      ["إدارة العمليات", "تنسيق تفاصيل العمليات ومواعيدها والفريق المسؤول عنها.", Stethoscope],
      ["المواعيد والتقويم", "إدارة الحجوزات والمواعيد وزيارات المرضى.", CalendarDays],
      ["الفريق والصلاحيات", "تنظيم وصول الموظفين حسب الأدوار والمسؤوليات.", ShieldCheck],
      ["الإدارة المالية", "متابعة الإيرادات والمصروفات والحركة المالية.", Wallet],
      ["التقارير والمؤشرات", "رؤية أوضح لنشاط العيادة ومؤشرات الأداء.", BarChart3],
      ["الملفات الطبية", "تنظيم مستندات وصور المرضى وسهولة الوصول إليها.", ImageIcon],
      ["إدارة الفروع", "متابعة الفروع والفرق من خلال رؤية إدارية موحدة.", Building2]
    ]
  }
};

function Logo() {
  return <a href="#" className="brand" aria-label="Hair Clinic OS home"><span className="brand-mark"><Layers3 size={21}/></span><span>HAIR CLINIC <b>OS</b></span></a>;
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const t = copy[lang];
  const isAr = lang === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const featureIcons = [Users, Stethoscope, CalendarDays, ShieldCheck, Wallet, BarChart3, ImageIcon, Building2];
  const plans = useMemo(() => [
    { name: t.starter, desc: isAr ? "للعيادات التي تبدأ بتنظيم عملياتها" : "For clinics getting organized", items: isAr ? ["إدارة المرضى والمواعيد", "إدارة العمليات", "إدارة أساسية للفريق", "تقارير تشغيلية"] : ["Patient & appointment management", "Procedure operations", "Core team management", "Operational reports"] },
    { name: t.growth, desc: isAr ? "للعيادات التي تحتاج تحكمًا أوسع" : "For clinics ready for more visibility", items: isAr ? ["كل مميزات الأساسية", "إدارة مالية وتقارير", "صلاحيات متقدمة", "إدارة الملفات والصور"] : ["Everything in Essential", "Finance & reporting", "Advanced permissions", "Files & image management"], featured: true },
    { name: t.enterprise, desc: isAr ? "للمجموعات والعيادات متعددة الفروع" : "For groups and multi-location clinics", items: isAr ? ["كل مميزات الاحترافية", "إدارة عدة فروع", "تهيئة حسب الاحتياج", "دعم وتدريب مخصص"] : ["Everything in Professional", "Multi-branch management", "Tailored configuration", "Dedicated onboarding"] }
  ], [t, isAr]);

  async function submitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    setStatus("sending");
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") || ""),
      clinic_name: String(form.get("clinic") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      branches: String(form.get("branches") || ""),
      message: String(form.get("message") || ""),
      language: lang,
      source: "website_demo_request"
    };
    try {
      if (supabase) {
        const { error } = await supabase.from("website_leads").insert(payload);
        if (error) throw error;
      } else {
        const existing = JSON.parse(localStorage.getItem("hcos_demo_requests") || "[]");
        localStorage.setItem("hcos_demo_requests", JSON.stringify([...existing, { ...payload, created_at: new Date().toISOString() }]));
      }
      setStatus("success");
      formElement.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <main dir={dir} className={isAr ? "site arabic" : "site"}>
      <header className="header">
        <div className="container nav-wrap">
          <Logo />
          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            {t.nav.map((n, i) => <a key={n} href={["#platform", "#features", "#workflow", "#pricing", "#faq"][i]} onClick={() => setMobileOpen(false)}>{n}</a>)}
          </nav>
          <div className="nav-actions">
            <button className="lang-btn" onClick={() => setLang(isAr ? "en" : "ar")}><Globe2 size={16}/>{isAr ? "EN" : "عربي"}</button>
            <a className="login-link" href="#contact">{t.login}</a>
            <a className="button button-small" href="#contact">{t.demo}<ArrowUpRight size={16}/></a>
            <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/>{t.eyebrow}</div>
            <h1>{t.heroA}<br/><span>{t.heroB}</span></h1>
            <p className="hero-description">{t.heroP}</p>
            <div className="hero-actions">
              <a className="button" href="#contact">{t.demo}<ArrowRight size={18}/></a>
              <a className="text-button" href="#platform"><span className="play-icon"><Play size={13} fill="currentColor"/></span>{t.explore}</a>
            </div>
            <div className="hero-proof"><div className="proof-avatars"><span>HC</span><span>OS</span><span>+</span></div><div><b>{isAr ? "مصمم لسير عمل العيادات" : "Designed around clinic workflows"}</b><small>{isAr ? "إدارة مترابطة من مكان واحد" : "One connected clinic workspace"}</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="dashboard-window">
              <div className="dash-top"><div className="dash-brand"><span className="mini-mark"><Layers3 size={14}/></span><b>Hair Clinic OS</b></div><div className="dash-user"><span className="live-dot"/> <span>Admin workspace</span><div className="user-avatar">A</div></div></div>
              <div className="dash-body">
                <aside className="dash-sidebar"><div className="side-active"><Layers3 size={15}/></div><div><Users size={15}/></div><div><CalendarDays size={15}/></div><div><Stethoscope size={15}/></div><div><Wallet size={15}/></div><div><BarChart3 size={15}/></div></aside>
                <div className="dash-content"><div className="dash-heading"><div><small>OVERVIEW</small><h3>Clinic dashboard</h3></div><span className="today-pill">Today⌄</span></div>
                  <div className="metric-grid"><div className="metric-card"><span>Patients</span><b>1,284</b><small className="positive">+12.8% <i>this month</i></small><Users className="metric-icon" size={17}/></div><div className="metric-card"><span>Appointments</span><b>36</b><small className="positive">+8.2% <i>this week</i></small><CalendarDays className="metric-icon" size={17}/></div><div className="metric-card"><span>Procedures</span><b>18</b><small className="neutral">Scheduled</small><Stethoscope className="metric-icon" size={17}/></div></div>
                  <div className="dash-lower"><div className="chart-card"><div className="chart-head"><b>Clinic activity</b><small>Last 7 days⌄</small></div><div className="chart"><div className="chart-y"><i>40</i><i>30</i><i>20</i><i>10</i></div><div className="chart-bars">{[36,58,43,75,54,88,67].map((h,i)=><div key={i} className="bar-pair"><i style={{height:`${h}%`}}/><i style={{height:`${Math.max(18,h-24)}%`}}/></div>)}</div></div><div className="chart-x"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
                    <div className="activity-card"><b>Today's schedule</b><div className="activity-row"><span className="activity-time">09:30</span><i className="activity-line"/><div><b>Patient consultation</b><small>Dr. Ahmed</small></div></div><div className="activity-row"><span className="activity-time">11:00</span><i className="activity-line teal"/><div><b>Procedure planning</b><small>Hair team</small></div></div><div className="activity-row"><span className="activity-time">13:15</span><i className="activity-line gold"/><div><b>Follow-up visit</b><small>Dr. Sara</small></div></div></div></div>
                </div>
              </div>
            </div>
            <div className="float-card float-patient"><span className="float-icon"><Users size={17}/></span><div><b>Patient journey</b><small>Connected & organized</small></div><CheckCircle2 size={17} className="float-check"/></div>
            <div className="float-card float-secure"><span className="secure-icon"><ShieldCheck size={17}/></span><div><b>Role-based access</b><small>For every team member</small></div></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>{t.trusted}</span><div className="trust-items"><b><Stethoscope size={17}/> CLINICAL WORKFLOW</b><b><Layers3 size={17}/> ONE WORKSPACE</b><b><ShieldCheck size={17}/> ROLE-BASED ACCESS</b></div></div>
      </section>

      <section className="section overview-section" id="platform">
        <div className="container"><div className="section-heading centered"><span className="section-kicker">{isAr ? "منصة واحدة" : "ONE PLATFORM"}</span><h2>{t.overview}</h2><p>{t.overviewP}</p></div>
          <div className="overview-grid"><div className="overview-main"><div className="overview-icon"><Layers3 size={23}/></div><span className="mini-label">{isAr ? "مساحة عمل موحدة" : "UNIFIED WORKSPACE"}</span><h3>{isAr ? "صورة كاملة عن عيادتك، بدون تشتت." : "A complete view of your clinic, without the clutter."}</h3><p>{isAr ? "اربط بيانات المرضى والمواعيد والعمليات والإدارة المالية في تجربة واحدة." : "Connect patient information, appointments, procedures and financial operations in one consistent experience."}</p><div className="overview-tags"><span><Check size={14}/> {isAr ? "بيانات منظمة" : "Organized data"}</span><span><Check size={14}/> {isAr ? "فرق مترابطة" : "Connected teams"}</span><span><Check size={14}/> {isAr ? "رؤية أوضح" : "Clearer visibility"}</span></div></div>
            <div className="overview-side"><div className="mini-stat"><span className="stat-icon blue"><Users size={18}/></span><div><b>{isAr ? "إدارة المرضى" : "Patient management"}</b><small>{isAr ? "ملفات ورحلات متابعة" : "Profiles & patient journeys"}</small></div><ArrowUpRight size={16}/></div><div className="mini-stat"><span className="stat-icon green"><CalendarDays size={18}/></span><div><b>{isAr ? "المواعيد والعمليات" : "Appointments & procedures"}</b><small>{isAr ? "تنظيم وجدولة" : "Scheduling & coordination"}</small></div><ArrowUpRight size={16}/></div><div className="mini-stat"><span className="stat-icon purple"><CreditCard size={18}/></span><div><b>{isAr ? "الإدارة المالية" : "Financial management"}</b><small>{isAr ? "إيرادات ومصروفات" : "Income & expenses"}</small></div><ArrowUpRight size={16}/></div><div className="mini-stat"><span className="stat-icon orange"><BarChart3 size={18}/></span><div><b>{isAr ? "التقارير" : "Reports & insights"}</b><small>{isAr ? "متابعة الأداء" : "Performance visibility"}</small></div><ArrowUpRight size={16}/></div></div></div>
        </div>
      </section>

      <section className="section features-section" id="features"><div className="container"><div className="section-heading"><span className="section-kicker">{isAr ? "إمكانيات المنصة" : "PLATFORM CAPABILITIES"}</span><h2>{t.features}</h2><p>{t.featuresP}</p></div><div className="features-grid">{t.modules.map((m,i)=>{const Icon=featureIcons[i];return <article className="feature-card" key={m[0] as string}><div className={`feature-icon icon-${i}`}><Icon size={21}/></div><h3>{m[0] as string}</h3><p>{m[1] as string}</p><a href="#contact" aria-label="Learn more"><ArrowUpRight size={17}/></a></article>})}</div></div></section>

      <section className="section workflow-section" id="workflow"><div className="container workflow-grid"><div className="workflow-intro"><span className="section-kicker">{isAr ? "سير عمل مترابط" : "A CONNECTED WORKFLOW"}</span><h2>{t.workflow}</h2><p>{t.workflowP}</p><a className="button button-outline" href="#contact">{t.demo}<ArrowRight size={17}/></a></div><div className="steps-list">{t.steps.map((s,i)=><div className="step" key={s}><div className="step-number">0{i+1}</div><div><h3>{s}</h3><p>{t.stepsText[i]}</p></div><div className="step-check"><Check size={16}/></div></div>)}</div></div></section>

      <section className="section pricing-section" id="pricing"><div className="container"><div className="section-heading centered"><span className="section-kicker">{isAr ? "الباقات والأسعار" : "PLANS & PRICING"}</span><h2>{t.pricing}</h2><p>{t.pricingP}</p></div><div className="pricing-grid">{plans.map((p,i)=><article className={`price-card ${p.featured ? "featured" : ""}`} key={p.name}>{p.featured && <div className="popular-ribbon">{t.popular}</div>}<div className="price-top"><span className="plan-index">0{i+1}</span><h3>{p.name}</h3><p>{p.desc}</p></div><div className="price-value"><strong>{isAr ? "حسب احتياجك" : "Custom quote"}</strong><small>{isAr ? "تسعير يناسب حجم العيادة" : "Pricing shaped around your clinic"}</small></div><ul>{p.items.map(x=><li key={x}><Check size={16}/>{x}</li>)}</ul><a className={p.featured ? "button" : "button button-outline"} href="#contact">{t.contactPrice}<ArrowRight size={16}/></a></article>)}</div><p className="pricing-note"><CircleHelp size={15}/>{isAr ? "كل باقة يتم تحديدها بعد فهم عدد المستخدمين والفروع واحتياجات التشغيل." : "Every plan is scoped around your team size, branches and operational requirements."}</p></div></section>

      <section className="section faq-section" id="faq"><div className="container faq-grid"><div className="section-heading"><span className="section-kicker">{isAr ? "محتاج تعرف أكتر؟" : "NEED TO KNOW MORE?"}</span><h2>{t.faqTitle}</h2><p>{isAr ? "لو عندك سؤال آخر، تواصل معنا وسنساعدك." : "If you have another question, get in touch and we will be happy to help."}</p><a className="text-button faq-contact" href="#contact"><MessageCircle size={17}/>{isAr ? "تواصل مع فريقنا" : "Talk to our team"}<ArrowUpRight size={16}/></a></div><div className="faq-list">{t.faqs.map((f,i)=><div className={`faq-item ${openFaq===i?"active":""}`} key={f[0]}><button onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{f[0]}</span><ChevronDown size={18}/></button>{openFaq===i&&<p>{f[1]}</p>}</div>)}</div></div></section>

      <section className="cta-section"><div className="container cta-inner"><div><span className="section-kicker">{isAr ? "خطوتك التالية" : "YOUR NEXT STEP"}</span><h2>{t.ctaTitle}</h2><p>{t.ctaP}</p></div><a className="button button-light" href="#contact">{t.ctaButton}<ArrowUpRight size={18}/></a><div className="cta-decoration"><Layers3 size={180}/></div></div></section>

      <section className="section contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="section-kicker">{isAr ? "احجز عرضًا تجريبيًا" : "LET'S CONNECT"}</span>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactP}</p>
            <div className="contact-benefits">
              <div>
                <span><Clock3 size={18}/></span>
                <div>
                  <b>{isAr ? "عرض يناسب وقتك" : "A demo on your schedule"}</b>
                  <small>{isAr ? "نتفق على الموعد المناسب" : "We will find a time that works"}</small>
                </div>
              </div>
              <div>
                <span><Headphones size={18}/></span>
                <div>
                  <b>{isAr ? "تواصل مباشر" : "Personal consultation"}</b>
                  <small>{isAr ? "نفهم احتياجات عيادتك" : "Let's understand your clinic needs"}</small>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={submitLead}>
            <div className="form-heading">
              <div>
                <span className="section-kicker">{isAr ? "طلب عرض تجريبي" : "DEMO REQUEST"}</span>
                <h3>{isAr ? "ابدأ المحادثة" : "Tell us about your clinic"}</h3>
              </div>
              <span className="form-mark"><Sparkles size={20}/></span>
            </div>
            <div className="form-row">
              <label>{t.name}<input name="name" required placeholder={isAr ? "اكتب اسمك" : "Your full name"}/></label>
              <label>{t.clinic}<input name="clinic" required placeholder={isAr ? "اسم العيادة" : "Clinic name"}/></label>
            </div>
            <div className="form-row">
              <label>{t.email}<input name="email" type="email" required placeholder="name@clinic.com"/></label>
              <label>{t.phone}<input name="phone" required placeholder="+20"/></label>
            </div>
            <label>{t.branches}
              <select name="branches" defaultValue="">
                <option value="" disabled>{isAr ? "اختر عدد الفروع" : "Select branches"}</option>
                <option>1</option><option>2–3</option><option>4–10</option><option>10+</option>
              </select>
            </label>
            <label>{t.message}<textarea name="message" rows={3} placeholder={isAr ? "اكتب أي تفاصيل تساعدنا" : "Share your requirements (optional)"}/></label>
            <button className="button submit-button" type="submit" disabled={status === "sending"}>
              {status === "sending" ? t.sending : t.send}<ArrowRight size={17}/>
            </button>
            {status === "success" && <p className="form-status success"><CheckCircle2 size={16}/>{t.success}</p>}
            {status === "error" && <p className="form-status error">{t.error}</p>}
            <small className="privacy-note"><ShieldCheck size={13}/>{isAr ? "سنستخدم بياناتك للتواصل بخصوص طلبك فقط." : "Your details are used only to respond to your request."}</small>
          </form>
        </div>
      </section>

      <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Logo/><p>{t.footerText}</p></div><div className="footer-col"><b>{t.product}</b><a href="#platform">{t.nav[0]}</a><a href="#features">{t.nav[1]}</a><a href="#pricing">{t.nav[3]}</a></div><div className="footer-col"><b>{t.company}</b><a href="#workflow">{t.nav[2]}</a><a href="#faq">{t.nav[4]}</a><a href="#contact">{isAr?"تواصل معنا":"Contact"}</a></div><div className="footer-col"><b>{t.connect}</b><a href="mailto:hello@hairclinicos.com"><Mail size={15}/> hello@hairclinicos.com</a><a href="#contact"><Phone size={15}/> {isAr?"اطلب التواصل":"Request a call"}</a></div></div><div className="footer-bottom"><span>{t.copyright}</span><span>{isAr?"صُنع لتنظيم أفضل":"Built for better clinic operations"} <span className="footer-heart">✦</span></span></div></div></footer>
    </main>
  );
}
