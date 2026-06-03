"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  Brain,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Command,
  Download,
  FileBarChart,
  Filter,
  HeartPulse,
  LayoutDashboard,
  Lock,
  LogIn,
  Menu,
  Moon,
  PieChart,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  UserRound,
  Users,
  WandSparkles,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType } from "react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart as RePieChart,
  PolarAngleAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { api, fallbackDashboard } from "@/lib/api";
import { useAppStore } from "@/store/use-app-store";
import type { ChartPoint, DashboardData } from "@/types/api";

type IconComponent = ComponentType<{ size?: number; className?: string }>;

type PageKey =
  | "landing"
  | "login"
  | "register"
  | "student-dashboard"
  | "survey-center"
  | "wellness-insights"
  | "ai-recommendations"
  | "analytics-dashboard"
  | "reports-center"
  | "admin-dashboard"
  | "profile-settings"
  | "notification-center"
  | "institution-overview"
  | "risk-monitoring-center"
  | "export-reports-center";

const navItems = [
  { label: "Dashboard", href: "/student-dashboard", icon: LayoutDashboard },
  { label: "Surveys", href: "/survey-center", icon: ClipboardList },
  { label: "Analytics", href: "/analytics-dashboard", icon: BarChart3 },
  { label: "Insights", href: "/wellness-insights", icon: HeartPulse },
  { label: "Recommendations", href: "/ai-recommendations", icon: WandSparkles },
  { label: "Reports", href: "/reports-center", icon: FileBarChart },
  { label: "Risk Center", href: "/risk-monitoring-center", icon: ShieldAlert },
  { label: "Users", href: "/admin-dashboard", icon: Users },
  { label: "Settings", href: "/profile-settings", icon: Settings }
];

const routeMap: Record<string, PageKey> = {
  "/": "landing",
  "/login": "login",
  "/register": "register",
  "/student-dashboard": "student-dashboard",
  "/survey-center": "survey-center",
  "/wellness-insights": "wellness-insights",
  "/ai-recommendations": "ai-recommendations",
  "/analytics-dashboard": "analytics-dashboard",
  "/reports-center": "reports-center",
  "/admin-dashboard": "admin-dashboard",
  "/profile-settings": "profile-settings",
  "/notification-center": "notification-center",
  "/institution-overview": "institution-overview",
  "/risk-monitoring-center": "risk-monitoring-center",
  "/export-reports-center": "export-reports-center"
};

const palette = ["#14b8a6", "#6366f1", "#f97363", "#f59e0b", "#22c55e", "#0ea5e9"];

const riskStudents = [
  { name: "Aarav S.", dept: "Computer Science", risk: "High", riskScore: 91, stress: 9, sleep: 42, wellness: 34, trend: "+18%" },
  { name: "Maya R.", dept: "Design", risk: "High", riskScore: 86, stress: 8, sleep: 48, wellness: 39, trend: "+11%" },
  { name: "Kabir N.", dept: "Commerce", risk: "Moderate", riskScore: 67, stress: 7, sleep: 61, wellness: 58, trend: "+6%" },
  { name: "Ira V.", dept: "Psychology", risk: "Emerging", riskScore: 59, stress: 6, sleep: 64, wellness: 63, trend: "+4%" }
];

const recommendations = [
  { priority: "High", category: "Sleep", impact: "Strong", title: "Sleep recovery protocol", action: "Protect a 7.5 hour sleep window for three nights and start a 20 minute wind-down routine." },
  { priority: "High", category: "Stress", impact: "Strong", title: "Counselor intervention", action: "Schedule a confidential check-in and split the next academic task into three visible actions." },
  { priority: "Moderate", category: "Activity", impact: "Medium", title: "Movement micro-habit", action: "Add a 15 minute walk after class on Monday, Wednesday, and Friday." },
  { priority: "Moderate", category: "Digital Wellness", impact: "Medium", title: "Screen reset", action: "Create two device-free study blocks and remove screens during the final hour before sleep." }
];

const heatmap = Array.from({ length: 35 }, (_, index) => ({
  value: 20 + ((index * 17) % 77),
  label: ["Mon", "Tue", "Wed", "Thu", "Fri"][index % 5]
}));

export function Dashboard({ page }: { page?: PageKey }) {
  const pathname = usePathname();
  const pageKey = page ?? routeMap[pathname] ?? "landing";
  const [data, setData] = useState<DashboardData>(fallbackDashboard);
  const [loading, setLoading] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { darkMode, setDarkMode } = useAppStore();

  useEffect(() => {
    Promise.all([
      api<{ data: DashboardData["overview"] }>("/analytics/overview"),
      api<{ data: DashboardData["stressDistribution"] }>("/analytics/stress-distribution"),
      api<{ data: DashboardData["sleepVsStress"] }>("/analytics/sleep-vs-stress"),
      api<{ data: DashboardData["screenTime"] }>("/analytics/screen-time-analysis")
    ])
      .then(([overview, stressDistribution, sleepVsStress, screenTime]) =>
        setData({
          ...fallbackDashboard,
          overview: overview.data,
          stressDistribution: stressDistribution.data,
          sleepVsStress: sleepVsStress.data,
          screenTime: screenTime.data
        })
      )
      .catch(() => toast("Cognia is showing demo intelligence until the API is connected."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (pageKey !== "landing") toast("Live analytics refreshed", { icon: "OK" });
    }, 45000);
    return () => window.clearInterval(interval);
  }, [pageKey]);

  if (pageKey === "landing") return <LandingPage data={data} darkMode={darkMode} setDarkMode={setDarkMode} />;
  if (pageKey === "login" || pageKey === "register") return <AuthPage mode={pageKey} darkMode={darkMode} setDarkMode={setDarkMode} />;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-teal-300 selection:text-slate-950">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_90%_0%,rgba(99,102,241,0.20),transparent_30%),linear-gradient(180deg,#020617,#0f172a_42%,#111827)]" />
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className={`transition-all duration-300 ${collapsed ? "lg:pl-24" : "lg:pl-72"}`}>
        <Topbar pageKey={pageKey} darkMode={darkMode} setDarkMode={setDarkMode} setMobileOpen={setMobileOpen} />
        <div className="mx-auto max-w-[1500px] px-4 pb-12 pt-5 sm:px-6 lg:px-8">
          {loading ? <SkeletonGrid /> : <PageContent pageKey={pageKey} data={data} />}
        </div>
      </div>
    </main>
  );
}

function LandingPage({
  data,
  darkMode,
  setDarkMode
}: {
  data: DashboardData;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}) {
  const stats = [
    ["Students monitored", "42.8K"],
    ["Risk signals analyzed", "2.4M"],
    ["Avg. response time", "8 min"],
    ["Wellness lift", "+23%"]
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(45,212,191,0.24),transparent_28%),radial-gradient(circle_at_80%_5%,rgba(99,102,241,0.28),transparent_32%),linear-gradient(135deg,#050816,#0f172a_45%,#111827)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="relative">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Brand />
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            {["Platform", "Analytics", "AI", "Impact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <IconButton onClick={() => setDarkMode(!darkMode)} label="Toggle theme">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </IconButton>
            <Link href="/login" className="hidden rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur transition hover:bg-white/10 sm:inline-flex">
              Login
            </Link>
            <Link href="/student-dashboard" className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-2xl shadow-teal-500/20 transition hover:bg-teal-100">
              Launch demo
            </Link>
          </div>
        </nav>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pb-24 lg:pt-16">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-teal-100 shadow-2xl shadow-teal-500/10 backdrop-blur">
              <Sparkles size={16} /> Enterprise wellness intelligence for modern institutions
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal md:text-7xl">
              COGNIA
              <span className="block bg-gradient-to-r from-teal-200 via-white to-indigo-200 bg-clip-text text-transparent">
                Understand. Analyze. Improve.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              A next-generation Student Wellness Intelligence Platform that turns student well-being signals into
              intervention-ready analytics, risk monitoring, and AI-powered support recommendations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/analytics-dashboard" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-teal-300 px-5 font-semibold text-slate-950 shadow-2xl shadow-teal-500/20 transition hover:bg-teal-200">
                Explore analytics <ArrowRight size={18} />
              </Link>
              <Link href="/ai-recommendations" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-5 font-semibold text-white backdrop-blur transition hover:bg-white/15">
                View AI center <WandSparkles size={18} />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(([label, value]) => (
                <Counter key={label} label={label} value={value} />
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="relative min-h-[560px]">
            <FloatingCard className="absolute left-0 top-2 w-[88%] p-5 sm:w-[420px]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Institution risk command</p>
                  <p className="mt-1 text-2xl font-semibold">Live Wellness Graph</p>
                </div>
                <span className="rounded-full bg-teal-300/15 px-3 py-1 text-sm text-teal-200">Live</span>
              </div>
              <div className="mt-5 h-56">
                <SparkArea data={data.wellnessTrends} />
              </div>
            </FloatingCard>
            <FloatingCard className="absolute right-0 top-36 w-[78%] p-5 sm:w-[360px]">
              <p className="text-sm text-slate-400">AI intervention queue</p>
              <div className="mt-4 space-y-3">
                {recommendations.slice(0, 3).map((item) => (
                  <div key={item.title} className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{item.title}</p>
                      <span className="text-xs text-teal-200">{item.priority}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-400">{item.action}</p>
                  </div>
                ))}
              </div>
            </FloatingCard>
            <FloatingCard className="absolute bottom-8 left-8 w-[76%] p-5 sm:w-[330px]">
              <div className="grid grid-cols-3 gap-3">
                {data.stressDistribution.map((item, index) => (
                  <div key={item.name} className="rounded-lg bg-white/5 p-3 text-center">
                    <p className="text-2xl font-semibold" style={{ color: palette[index] }}>
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.name}</p>
                  </div>
                ))}
              </div>
            </FloatingCard>
          </motion.div>
        </section>

        <LandingSections />
      </div>
    </main>
  );
}

function LandingSections() {
  const features: Array<[string, string, IconComponent]> = [
    ["Risk Intelligence", "Identify high-risk, moderate-risk, and emerging cases before they become institutional crises.", ShieldAlert],
    ["AI Recommendations", "Generate personalized wellness actions from sleep, stress, activity, and academic pressure signals.", WandSparkles],
    ["Institution Analytics", "Track departments, years, cohorts, and trends in a unified command center.", Building2],
    ["Reports Automation", "Export CSV, Excel, and PDF-ready wellness intelligence for stakeholders.", Download]
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20">
      <section id="platform" className="grid gap-4 md:grid-cols-4">
        {features.map(([title, text, Icon]) => (
          <motion.article
            key={String(title)}
            whileHover={{ y: -6 }}
            className="rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl"
          >
            <Icon className="text-teal-200" size={24} />
            <h2 className="mt-5 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
          </motion.article>
        ))}
      </section>
      <section id="analytics" className="mt-16 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Panel title="Student Wellness Showcase" eyebrow="Personalized journeys">
          <div className="space-y-4">
            {["Wellness score improved 14%", "Sleep consistency recovered", "Academic balance plan accepted"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg bg-white/5 p-4">
                <CheckCircle2 className="text-teal-200" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Analytics Showcase" eyebrow="Population intelligence">
          <div className="grid gap-4 md:grid-cols-3">
            {["Heatmaps", "Correlation matrix", "Trend analysis"].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-slate-950/40 p-4">
                <p className="font-medium">{item}</p>
                <div className="mt-4 grid grid-cols-5 gap-1">
                  {heatmap.slice(0, 15).map((cell, index) => (
                    <span key={index} className="h-5 rounded" style={{ background: `rgba(20,184,166,${cell.value / 110})` }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>
      <section id="impact" className="mt-6 grid gap-6 lg:grid-cols-3">
        {["Reduce intervention latency", "Improve counselor allocation", "Create measurable support systems"].map((item) => (
          <Panel key={item} title={item} eyebrow="Institution impact">
            <p className="text-sm leading-6 text-slate-400">
              Cognia converts scattered wellness surveys into board-ready intelligence, audit trails, and action plans.
            </p>
          </Panel>
        ))}
      </section>
      <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 md:flex-row">
        <span>COGNIA - Student Wellness Intelligence Platform</span>
        <span>Understand. Analyze. Improve.</span>
      </footer>
    </div>
  );
}

function PageContent({ pageKey, data }: { pageKey: PageKey; data: DashboardData }) {
  const content = useMemo(() => {
    switch (pageKey) {
      case "student-dashboard":
        return <StudentDashboard data={data} />;
      case "survey-center":
        return <SurveyCenter />;
      case "wellness-insights":
        return <WellnessInsights data={data} />;
      case "ai-recommendations":
        return <RecommendationsCenter />;
      case "analytics-dashboard":
        return <AnalyticsDashboard data={data} />;
      case "reports-center":
        return <ReportsCenter />;
      case "admin-dashboard":
        return <AdminDashboard data={data} />;
      case "profile-settings":
        return <ProfileSettings />;
      case "notification-center":
        return <NotificationCenter />;
      case "institution-overview":
        return <InstitutionOverview data={data} />;
      case "risk-monitoring-center":
        return <RiskMonitoringCenter data={data} />;
      case "export-reports-center":
        return <ExportReportsCenter />;
      default:
        return <StudentDashboard data={data} />;
    }
  }, [data, pageKey]);

  return <motion.div key={pageKey} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{content}</motion.div>;
}

function StudentDashboard({ data }: { data: DashboardData }) {
  return (
    <Stack>
      <HeroHeader
        eyebrow="Student Dashboard"
        title="Welcome back, Asha"
        description="Your wellness profile blends stress, sleep, activity, academic pressure, and recent survey signals into one actionable view."
        action="Take wellness survey"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Kpi title="Wellness Score" value="82/100" note="Low risk" icon={HeartPulse} tone="teal" />
        <Kpi title="Stress Score" value="4.2/10" note="-12% this week" icon={ShieldAlert} tone="indigo" />
        <Kpi title="Sleep Analysis" value="7.1h" note="+38 min avg" icon={Moon} tone="amber" />
        <Kpi title="Activity Score" value="76%" note="3 active days" icon={Activity} tone="rose" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
        <Panel title="Risk Classification" eyebrow="AI wellness score">
          <div className="grid gap-4 sm:grid-cols-3">
            <ProgressRing label="Wellness" value={82} color="#14b8a6" />
            <ProgressRing label="Sleep" value={74} color="#6366f1" />
            <ProgressRing label="Activity" value={76} color="#f59e0b" />
          </div>
        </Panel>
        <Panel title="Wellness Trends" eyebrow="Weekly and monthly analysis">
          <SparkArea data={data.wellnessTrends} />
        </Panel>
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        <Timeline />
        <RecommendationsCenter compact />
        <SurveyHistory />
      </div>
    </Stack>
  );
}

function SurveyCenter() {
  const questions = ["Sleep hours", "Screen time", "Stress level", "Academic pressure", "Physical activity", "Mental wellness"];
  return (
    <Stack>
      <HeroHeader eyebrow="Survey Center" title="Dynamic wellness surveys" description="Anonymous and authenticated surveys with validated wellness inputs and completion tracking." action="Publish survey" />
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Active Survey" eyebrow="Student experience">
          <div className="space-y-4">
            {questions.map((question, index) => (
              <div key={question} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{question}</p>
                  <span className="text-xs text-slate-400">Q{index + 1}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-800">
                  <div className="h-2 rounded-full bg-teal-300" style={{ width: `${54 + index * 6}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Survey Operations" eyebrow="Real-time completion">
          <div className="grid gap-4 sm:grid-cols-3">
            <Kpi title="Completion" value="87%" note="Target 90%" icon={CheckCircle2} tone="teal" />
            <Kpi title="Anonymous" value="41%" note="Privacy mode" icon={Lock} tone="indigo" />
            <Kpi title="Avg. Time" value="3m 18s" note="Fast survey" icon={Calendar} tone="amber" />
          </div>
          <div className="mt-5 h-72">
            <BarMetric data={[{ name: "Mon", value: 72 }, { name: "Tue", value: 91 }, { name: "Wed", value: 84 }, { name: "Thu", value: 103 }, { name: "Fri", value: 118 }]} />
          </div>
        </Panel>
      </div>
    </Stack>
  );
}

function WellnessInsights({ data }: { data: DashboardData }) {
  return (
    <Stack>
      <HeroHeader eyebrow="Wellness Insights" title="Behavioral signals that explain student well-being" description="Connect sleep, activity, stress, and academic load into clear intervention narratives." action="Generate insight" />
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="Sleep vs Stress" eyebrow="Correlation analysis">
          <LineMetric data={data.sleepVsStress} />
        </Panel>
        <Panel title="Wellness Distribution" eyebrow="Risk-weighted cohorts">
          <Donut data={data.stressDistribution} />
        </Panel>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {["Low sleep is the strongest predictor of next-week stress.", "Year 4 placement cohorts show the fastest risk acceleration.", "Students with 3+ activity days recover wellness score 22% faster."].map((item) => (
          <InsightCard key={item} text={item} />
        ))}
      </div>
    </Stack>
  );
}

function RecommendationsCenter({ compact = false }: { compact?: boolean }) {
  return (
    <Panel title="AI Recommendation Center" eyebrow="Rule engine output">
      <div className={`grid gap-4 ${compact ? "" : "lg:grid-cols-2"}`}>
        {recommendations.map((item) => (
          <motion.article key={item.title} whileHover={{ y: -4 }} className="rounded-lg border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-slate-400">{item.category}</p>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs ${item.priority === "High" ? "bg-rose-400/15 text-rose-200" : "bg-teal-300/15 text-teal-200"}`}>{item.priority}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">{item.action}</p>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
              <span className="text-slate-400">Impact level</span>
              <span className="font-medium text-white">{item.impact}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </Panel>
  );
}

function AnalyticsDashboard({ data }: { data: DashboardData }) {
  return (
    <Stack>
      <HeroHeader eyebrow="Advanced Analytics" title="Institution-wide wellness intelligence" description="Interactive filters, drill-down analytics, cohort views, heatmaps, and trend analysis for leadership teams." action="Create snapshot" />
      <Filters />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Kpi title="Students" value="18,420" note="Active profiles" icon={Users} tone="teal" />
        <Kpi title="Responses" value={String(data.overview.totalResponses)} note="Live API" icon={ClipboardList} tone="indigo" />
        <Kpi title="High Risk" value={String(data.overview.highRiskStudents)} note={`${data.overview.riskRate}% rate`} icon={ShieldAlert} tone="rose" />
        <Kpi title="Wellness Avg" value={`${data.overview.wellnessScore}`} note="AI score" icon={Brain} tone="amber" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Trend Analysis" eyebrow="Line and area charts">
          <LineMetric data={data.sleepVsStress} />
        </Panel>
        <Panel title="Risk Distribution" eyebrow="Donut chart">
          <Donut data={data.stressDistribution} />
        </Panel>
      </div>
      <div className="grid gap-5 xl:grid-cols-3">
        <Panel title="Sleep Analytics" eyebrow="Department drill-down"><BarMetric data={data.screenTime} /></Panel>
        <Panel title="Correlation Matrix" eyebrow="Stress drivers"><CorrelationMatrix /></Panel>
        <Panel title="Risk Heatmap" eyebrow="Weekly pulse"><Heatmap /></Panel>
      </div>
    </Stack>
  );
}

function ReportsCenter() {
  return (
    <Stack>
      <HeroHeader eyebrow="Reports Center" title="Board-ready reporting in minutes" description="Create wellness reports, counselor summaries, cohort risk exports, and audit packets." action="New report" />
      <ReportGrid />
    </Stack>
  );
}

function AdminDashboard({ data }: { data: DashboardData }) {
  return (
    <Stack>
      <HeroHeader eyebrow="Admin Dashboard" title="Operate wellness programs at institutional scale" description="Manage surveys, users, questions, recommendations, reports, completion rates, and operational health." action="Manage surveys" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Kpi title="Total Responses" value={String(data.overview.totalResponses)} note="Survey pipeline" icon={ClipboardList} tone="teal" />
        <Kpi title="Total Students" value="18.4K" note="Synced users" icon={Users} tone="indigo" />
        <Kpi title="Risk Stats" value={`${data.overview.riskRate}%`} note="High-risk rate" icon={ShieldAlert} tone="rose" />
        <Kpi title="Wellness Stats" value={`${data.overview.wellnessScore}`} note="Avg score" icon={HeartPulse} tone="amber" />
        <Kpi title="Completion" value="87%" note="+4.8%" icon={CheckCircle2} tone="teal" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1fr_0.9fr]">
        <Panel title="Management Console" eyebrow="Enterprise controls">
          <div className="grid gap-3 sm:grid-cols-2">
            {["Manage Surveys", "Manage Questions", "Manage Users", "Manage Reports", "Manage Recommendations", "Audit Logs"].map((item) => (
              <button key={item} onClick={() => toast.success(`${item} opened`)} className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-left transition hover:bg-white/[0.08]">
                <p className="font-medium">{item}</p>
                <p className="mt-1 text-sm text-slate-400">Role-based, validated operations</p>
              </button>
            ))}
          </div>
        </Panel>
        <Panel title="Export Toolkit" eyebrow="CSV, Excel, PDF">
          <div className="space-y-3">
            {["CSV analytics export", "Excel cohort workbook", "PDF executive report"].map((item) => (
              <button key={item} onClick={() => toast.success(`${item} queued`)} className="flex w-full items-center justify-between rounded-lg bg-white/[0.04] p-4 transition hover:bg-white/[0.08]">
                <span>{item}</span>
                <Download size={18} />
              </button>
            ))}
          </div>
        </Panel>
      </div>
    </Stack>
  );
}

function ProfileSettings() {
  return (
    <Stack>
      <HeroHeader eyebrow="Profile Settings" title="Personalize your Cognia workspace" description="Institution identity, notification rules, integrations, security settings, and dark mode preferences." action="Save changes" />
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="Institution Profile" eyebrow="Workspace">
          <SettingsRows rows={["Institution name", "Counseling unit", "Academic calendar", "Data retention policy"]} />
        </Panel>
        <Panel title="Security Settings" eyebrow="Enterprise controls">
          <SettingsRows rows={["JWT session policy", "Role-based access", "Audit log retention", "CORS allowlist"]} />
        </Panel>
      </div>
    </Stack>
  );
}

function NotificationCenter() {
  return (
    <Stack>
      <HeroHeader eyebrow="Notification Center" title="Live alerts and activity tracking" description="Real-time dashboard updates, risk alerts, recommendation activity, and audit events." action="Configure alerts" />
      <Panel title="Notification Stream" eyebrow="Live operations">
        <div className="space-y-3">
          {["High-risk case opened by counselor", "Analytics snapshot refreshed", "New survey response submitted", "PDF report export completed"].map((item, index) => (
            <div key={item} className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-300/15 text-teal-200">{index + 1}</span>
              <div>
                <p className="font-medium">{item}</p>
                <p className="text-sm text-slate-400">{index + 2} minutes ago</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </Stack>
  );
}

function InstitutionOverview({ data }: { data: DashboardData }) {
  return (
    <Stack>
      <HeroHeader eyebrow="Institution Overview" title="A complete wellness command center" description="Monitor departments, academic years, cohorts, support load, and institutional impact." action="Open cohort map" />
      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <Panel title="Population Analytics" eyebrow="Departments">
          <BarMetric data={data.departmentAnalytics} />
        </Panel>
        <Panel title="Institution Impact" eyebrow="Support outcomes">
          <div className="grid gap-4 md:grid-cols-3">
            <Kpi title="Interventions" value="428" note="+19%" icon={HeartPulse} tone="teal" />
            <Kpi title="Counselor Load" value="71%" note="Balanced" icon={Users} tone="indigo" />
            <Kpi title="At-risk Recovery" value="31%" note="30 days" icon={Activity} tone="amber" />
          </div>
        </Panel>
      </div>
    </Stack>
  );
}

function RiskMonitoringCenter({ data }: { data: DashboardData }) {
  return (
    <Stack>
      <HeroHeader eyebrow="Risk Monitoring Center" title="Identify students requiring intervention" description="Track high-risk, moderate-risk, and emerging-risk cases with stress, sleep, wellness, and trend indicators." action="Assign counselor" />
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Risk Queue" eyebrow="Color-coded classification">
          <div className="space-y-3">
            {riskStudents.map((student) => (
              <div key={student.name} className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4 md:grid-cols-[1fr_0.8fr] md:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className={`h-3 w-3 rounded-full ${student.risk === "High" ? "bg-rose-400" : student.risk === "Moderate" ? "bg-amber-300" : "bg-teal-300"}`} />
                    <p className="font-semibold">{student.name}</p>
                    <span className="text-sm text-slate-400">{student.dept}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">Trend tracking: {student.trend} risk acceleration</p>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-sm">
                  <MiniScore label="Risk" value={student.riskScore} />
                  <MiniScore label="Stress" value={student.stress * 10} />
                  <MiniScore label="Sleep" value={student.sleep} />
                  <MiniScore label="Wellness" value={student.wellness} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Risk Trend" eyebrow="Emerging cases">
          <SparkArea data={data.wellnessTrends} />
        </Panel>
      </div>
    </Stack>
  );
}

function ExportReportsCenter() {
  return (
    <Stack>
      <HeroHeader eyebrow="Export & Reports Center" title="Export intelligence across every stakeholder format" description="Generate CSV, Excel, and PDF outputs with access controls, audit events, and report history." action="Export all" />
      <ReportGrid />
    </Stack>
  );
}

function AuthPage({ mode, darkMode, setDarkMode }: { mode: "login" | "register"; darkMode: boolean; setDarkMode: (value: boolean) => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#050816] px-5 text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(20,184,166,0.24),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(99,102,241,0.25),transparent_32%)]" />
      <div className="relative w-full max-w-md rounded-lg border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-black/30 backdrop-blur-2xl">
        <div className="mb-8 flex items-center justify-between">
          <Brand />
          <IconButton label="Toggle theme" onClick={() => setDarkMode(!darkMode)}>{darkMode ? <Sun size={18} /> : <Moon size={18} />}</IconButton>
        </div>
        <h1 className="text-3xl font-semibold">{mode === "login" ? "Welcome back" : "Create your workspace"}</h1>
        <p className="mt-2 text-sm text-slate-400">Secure access for students, counselors, and administrators.</p>
        <div className="mt-6 space-y-4">
          {mode === "register" && <Input label="Full name" placeholder="Asha Kumar" />}
          <Input label="Email" placeholder="admin@cognia.edu" />
          <Input label="Password" placeholder="Password" type="password" />
          {mode === "register" && <Input label="Institution" placeholder="Cognia University" />}
        </div>
        <button onClick={() => toast.success("Demo authentication complete")} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-teal-300 font-semibold text-slate-950 transition hover:bg-teal-200">
          {mode === "login" ? <LogIn size={18} /> : <Sparkles size={18} />}
          {mode === "login" ? "Login to Cognia" : "Create account"}
        </button>
        <p className="mt-5 text-center text-sm text-slate-400">
          {mode === "login" ? "New to Cognia?" : "Already have an account?"}{" "}
          <Link className="text-teal-200" href={mode === "login" ? "/register" : "/login"}>
            {mode === "login" ? "Register" : "Login"}
          </Link>
        </p>
      </div>
    </main>
  );
}

function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}: {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}) {
  const pathname = usePathname();
  return (
    <>
      <button className="fixed left-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-slate-950/80 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
        <Menu size={18} />
      </button>
      <aside className={`fixed inset-y-0 left-0 z-40 border-r border-white/10 bg-slate-950/75 backdrop-blur-2xl transition-all duration-300 ${collapsed ? "w-20" : "w-72"} ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex h-full flex-col p-4">
          <div className="flex items-center justify-between">
            {!collapsed && <Brand />}
            <button onClick={() => setCollapsed(!collapsed)} className="hidden rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/10 lg:block" aria-label="Collapse sidebar">
              {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
            <button onClick={() => setMobileOpen(false)} className="rounded-lg border border-white/10 p-2 lg:hidden" aria-label="Close navigation">
              <X size={18} />
            </button>
          </div>
          <div className="mt-7 space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition ${active ? "bg-teal-300 text-slate-950" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
                >
                  <Icon size={18} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
          <div className="mt-auto rounded-lg border border-white/10 bg-white/[0.04] p-4">
            {!collapsed ? (
              <>
                <p className="text-sm font-medium">Realtime engine</p>
                <p className="mt-1 text-xs text-slate-400">Live analytics refresh, audit logs, and risk alerts active.</p>
              </>
            ) : (
              <Command size={20} className="text-teal-200" />
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({
  pageKey,
  darkMode,
  setDarkMode,
  setMobileOpen
}: {
  pageKey: PageKey;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  setMobileOpen: (value: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button className="rounded-lg border border-white/10 p-2 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
          <Menu size={18} />
        </button>
        <div>
          <p className="text-sm text-slate-400">COGNIA Platform</p>
          <h1 className="text-xl font-semibold capitalize tracking-normal">{pageKey.replaceAll("-", " ")}</h1>
        </div>
        <div className="hidden h-10 flex-1 max-w-md items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-slate-400 md:flex">
          <Search size={16} />
          <span className="text-sm">Search students, cohorts, reports...</span>
        </div>
        <div className="flex items-center gap-2">
          <IconButton label="Notifications"><Bell size={18} /></IconButton>
          <IconButton label="Toggle theme" onClick={() => setDarkMode(!darkMode)}>{darkMode ? <Sun size={18} /> : <Moon size={18} />}</IconButton>
          <Link href="/profile-settings" className="grid h-10 w-10 place-items-center rounded-lg bg-teal-300 text-slate-950">
            <UserRound size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action: string }) {
  return (
    <section className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur-2xl">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-300/10 px-3 py-1 text-sm text-teal-200">
            <Sparkles size={15} /> {eyebrow}
          </p>
          <h2 className="max-w-4xl text-3xl font-semibold tracking-normal md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">{description}</p>
        </div>
        <button onClick={() => toast.success(`${action} ready`)} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-teal-300 px-4 font-semibold text-slate-950 transition hover:bg-teal-200">
          {action} <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

function Panel({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur-2xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-teal-200/80">{eyebrow}</p>
          <h2 className="mt-1 text-xl font-semibold tracking-normal">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function Kpi({ title, value, note, icon: Icon, tone }: { title: string; value: string; note: string; icon: typeof Brain; tone: "teal" | "indigo" | "amber" | "rose" }) {
  const toneMap = {
    teal: "text-teal-200 bg-teal-300/10",
    indigo: "text-indigo-200 bg-indigo-400/10",
    amber: "text-amber-200 bg-amber-300/10",
    rose: "text-rose-200 bg-rose-400/10"
  };
  return (
    <motion.article whileHover={{ y: -4 }} className="rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/10 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <span className={`grid h-10 w-10 place-items-center rounded-lg ${toneMap[tone]}`}><Icon size={18} /></span>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-normal">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{note}</p>
    </motion.article>
  );
}

function SparkArea({ data }: { data: ChartPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="cogniaScore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
        <XAxis dataKey="date" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
        <Area type="monotone" dataKey="score" stroke="#2dd4bf" strokeWidth={3} fill="url(#cogniaScore)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function LineMetric({ data }: { data: ChartPoint[] }) {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
          <XAxis dataKey="date" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
          <Line type="monotone" dataKey="sleep" stroke="#2dd4bf" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="stress" stroke="#f97363" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function BarMetric({ data }: { data: ChartPoint[] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
          <Bar dataKey="value" fill="#818cf8" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function Donut({ data }: { data: ChartPoint[] }) {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={72} outerRadius={112} paddingAngle={4}>
            {data.map((_, index) => <Cell key={index} fill={palette[index % palette.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}

function ProgressRing({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart innerRadius="70%" outerRadius="95%" data={[{ name: label, value, fill: color }]} startAngle={90} endAngle={-270}>
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" cornerRadius={8} background />
          <text x="50%" y="48%" textAnchor="middle" dominantBaseline="middle" fill="#fff" className="text-2xl font-semibold">{value}%</text>
          <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle" fill="#94a3b8" className="text-xs">{label}</text>
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}

function CorrelationMatrix() {
  const data = [
    { signal: "Sleep", stress: 42, activity: 72, screen: 36 },
    { signal: "Stress", stress: 88, activity: 44, screen: 79 },
    { signal: "Activity", stress: 39, activity: 81, screen: 48 }
  ];
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarAngleAxis dataKey="signal" stroke="#94a3b8" />
          <Radar dataKey="stress" stroke="#f97363" fill="#f97363" fillOpacity={0.26} />
          <Radar dataKey="activity" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.18} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

function Heatmap() {
  return (
    <div className="grid grid-cols-5 gap-2">
      {heatmap.map((cell, index) => (
        <div key={index} className="h-10 rounded-lg border border-white/10" title={cell.label} style={{ background: `rgba(20,184,166,${cell.value / 110})` }} />
      ))}
    </div>
  );
}

function Filters() {
  return (
    <div className="flex flex-wrap gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
      {["Department", "Academic Year", "Date Range", "Risk Level"].map((item) => (
        <button key={item} className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-slate-950/40 px-4 text-sm text-slate-300 hover:bg-white/10">
          <Filter size={15} /> {item}
        </button>
      ))}
    </div>
  );
}

function ReportGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {["Executive Wellness PDF", "Department CSV Export", "Counselor Excel Workbook", "Risk Monitoring Snapshot", "Survey Completion Report", "Audit Log Packet"].map((item) => (
        <Panel key={item} title={item} eyebrow="Report template">
          <p className="text-sm leading-6 text-slate-400">Scheduled, access-controlled, and ready for stakeholder review.</p>
          <button onClick={() => toast.success(`${item} export started`)} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-slate-950">
            <Download size={16} /> Export
          </button>
        </Panel>
      ))}
    </div>
  );
}

function Timeline() {
  return (
    <Panel title="Wellness Timeline" eyebrow="Progress tracking">
      <div className="space-y-4">
        {["Stress reduced after sleep plan", "Survey completed", "Activity streak started"].map((item, index) => (
          <div key={item} className="flex gap-3">
            <span className="mt-1 h-3 w-3 rounded-full bg-teal-300" />
            <div>
              <p className="font-medium">{item}</p>
              <p className="text-sm text-slate-400">{index + 1} days ago</p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function SurveyHistory() {
  return (
    <Panel title="Survey History" eyebrow="Recent submissions">
      <div className="space-y-3">
        {["Weekly wellness pulse", "Sleep quality check", "Academic pressure scan"].map((item) => (
          <div key={item} className="rounded-lg bg-white/[0.04] p-3">
            <p className="font-medium">{item}</p>
            <p className="text-sm text-slate-400">Completed with validated responses</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function InsightCard({ text }: { text: string }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
      <Brain className="text-teal-200" size={22} />
      <p className="mt-4 text-sm leading-6 text-slate-300">{text}</p>
    </motion.article>
  );
}

function SettingsRows({ rows }: { rows: string[] }) {
  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <div key={row} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <span>{row}</span>
          <span className="text-sm text-teal-200">Configured</span>
        </div>
      ))}
    </div>
  );
}

function MiniScore({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-slate-950/40 p-2">
      <p className="font-semibold">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}

function Input({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-300">{label}</span>
      <input type={type} placeholder={placeholder} className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-white/[0.06] px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-teal-300" />
    </label>
  );
}

function Counter({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
      <p className="text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{label}</p>
    </div>
  );
}

function FloatingCard({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className={`rounded-lg border border-white/10 bg-white/[0.08] shadow-2xl shadow-black/30 backdrop-blur-2xl ${className}`}>
      {children}
    </motion.div>
  );
}

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-300 text-slate-950 shadow-2xl shadow-teal-500/30">
        <Brain size={22} />
      </span>
      <span>
        <span className="block text-lg font-bold tracking-normal">COGNIA</span>
        <span className="block text-xs text-slate-400">Understand. Analyze. Improve.</span>
      </span>
    </Link>
  );
}

function IconButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} aria-label={label} className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-slate-200 backdrop-blur transition hover:bg-white/10">
      {children}
    </button>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="h-40 animate-pulse rounded-lg border border-white/10 bg-white/[0.05]" />
      ))}
    </div>
  );
}

function Stack({ children }: { children: React.ReactNode }) {
  return <div className="space-y-5">{children}</div>;
}
