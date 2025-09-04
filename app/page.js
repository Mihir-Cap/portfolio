"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Download, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

// Old-money color palette variables
// Palette used: deep-forest (#274231), navy (#0b2340), muted-gold (#bfa46f), cream (#f6f0e6), cocoa (#4b2e2e)

const projects = [
  {
    title: "Volume Spread Analysis [Advanced] – Pine Script Indicator",
    summary:
      "Advanced indicator replicating VSA logic to detect smart money moves using volume-price analysis.",
    tags: ["TradingView", "Pine Script", "Volume Analysis"],
    details:
      "Improved entry timing and confirmation logic during live trading, reducing false signals by 30%. Automated signal generation for low-volume breakouts and high-volume traps.",
    link: "https://github.com/Mihir-Cap/VSA-Advanced",
  },
  {
    title: "Supply and Demand Zones with Range Filter",
    summary:
      "Zone-detection indicator with automatic plotting, extensions, and real-time invalidation.",
    tags: ["Pine Script", "Technical Analysis", "Automation"],
    details:
      "Applied weighted body ratios to detect true institutional zones. Enabled more accurate swing and intraday setups based on multi-timeframe structure.",
    link: "https://github.com/Mihir-Cap/Supply_and_Demand_Zones_Range_Filter",
  },
  {
    title: "Bollinger Bands, SR Plotter, and Customizable EMAs Indicator",
    summary:
      "Unified dashboard integrating multiple indicators for dynamic decision-making.",
    tags: ["Pine Script", "Indicators", "Backtesting"],
    details:
      "Plotted trend shifts, support/resistance zones, and customizable EMAs for diverse strategies. Enhanced backtesting speed and accuracy across timeframes.",
    link: "https://github.com/Mihir-Cap/Bollinger_Bands_SR_Plotter_and_Customizable_EMAs",
  },
];

const skills = [
  {
    group: "Financial Analysis",
    items: [
      "Market Research",
      "Risk Management",
      "Portfolio Optimization",
      "Equity & Derivatives Trading",
    ],
  },
  {
    group: "Technical Analysis",
    items: [
      "Price Action",
      "Fibonacci Retracements",
      "RSI",
      "Moving Averages",
      "Support & Resistance",
    ],
  },
  {
    group: "Programming & Analytics",
    items: [
      "Python (Pandas, NumPy)",
      "SQL",
      "Pine Script",
      "TradingView",
      "ChartInk",
    ],
  },
  { group: "Tools", items: ["Excel (Financial Modelling)", "Git", "VS Code"] },
];

export default function Portfolio() {
  return (
    <div
      className="min-h-screen bg-[color:var(--cream)] text-[color:var(--cocoa)]"
      style={{ "--cream": "#f6f0e6", "--cocoa": "#4b2e2e" }}
    >
      <div className="max-w-6xl mx-auto p-6">
        <header className="flex items-center justify-between py-6">
          <div>
            <h1
              className="text-3xl font-semibold tracking-tight"
              style={{ color: "#274231" }}
            >
              Mihir Madkaikar
            </h1>
            <p className="mt-1 text-sm" style={{ color: "#0b2340" }}>
              Independent Trader • Financial Analyst • Algorithm Developer
            </p>
          </div>
          <nav className="flex gap-3 items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 shadow-sm"
              style={{ background: "#f6f0e6" }}
            >
              <Mail size={16} />
              <span className="text-sm">Contact</span>
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 shadow-sm"
              style={{ background: "#bfa46f" }}
            >
              <Download size={16} />
              <span className="text-sm">Resume</span>
            </a>
          </nav>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <section className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="rounded-2xl shadow-lg">
                <CardContent>
                  <h2
                    className="text-2xl font-semibold"
                    style={{ color: "#0b2340" }}
                  >
                    Profile
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed">
                    Analytical and self-driven individual with a B.E. in
                    Electronics & Telecommunication, passionate about financial
                    markets, quantitative trading, and data-driven
                    decision-making. Experienced in Python, Pine Script, and
                    SQL, with strong foundations in financial modelling and
                    valuation. Currently active as an independent trader and
                    seeking opportunities in financial/data analysis or market
                    strategy.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div>
                      <h3 className="text-sm font-medium">Location</h3>
                      <p className="text-sm">Kudal, Maharashtra</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium">Availability</h3>
                      <p className="text-sm">Open for collaborative roles</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-6">
                <h3
                  className="text-xl font-semibold"
                  style={{ color: "#274231" }}
                >
                  Highlighted Projects
                </h3>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((p) => (
                    <Card key={p.title} className="rounded-2xl">
                      <CardContent>
                        <h4 className="text-lg font-semibold">{p.title}</h4>
                        <p className="mt-2 text-sm leading-snug">{p.summary}</p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {p.details}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="text-xs px-2 py-1 rounded-xl border"
                              style={{ background: "#f6f0e6" }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-block text-xs underline"
                            style={{ color: "#0b2340" }}
                          >
                            View Project
                          </a>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>

          <aside className="space-y-4">
            <Card className="rounded-2xl p-4">
              <div>
                <h3
                  className="text-lg font-semibold"
                  style={{ color: "#0b2340" }}
                >
                  Skills
                </h3>
                <div className="mt-3">
                  {skills.map((s) => (
                    <div key={s.group} className="mb-3">
                      <h4 className="text-sm font-medium">{s.group}</h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {s.items.map((it) => (
                          <span
                            key={it}
                            className="text-xs px-2 py-1 rounded-xl border"
                            style={{ background: "#f6f0e6" }}
                          >
                            {it}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="rounded-2xl p-4">
              <h3
                className="text-lg font-semibold"
                style={{ color: "#274231" }}
              >
                Experience
              </h3>
              <ul className="mt-2 text-sm list-disc list-inside">
                <li>
                  Independent Trader (Jan 2024 – Present): Designed custom Pine
                  indicators, conducted market research, applied risk management
                  for portfolio growth.
                </li>
                <li>
                  Trading Intern – Growth Traders (Oct 2024 – Dec 2024):
                  Researched macroeconomic events, generated market behavior
                  reports, analyzed volatility patterns.
                </li>
                <li>
                  Self-directed Research & Learning (Jun 2023 – Dec 2023): Built
                  foundations in finance, technical analysis, and programming
                  with Python/Pine.
                </li>
              </ul>
            </Card>

            <Card className="rounded-2xl p-4">
              <h3
                className="text-lg font-semibold"
                style={{ color: "#0b2340" }}
              >
                Education
              </h3>
              <p className="mt-2 text-sm">
                B.E. Electronics and Telecommunication (8.4 CGPA) – Vidyalankar
                Institute of Technology (2019 – 2023)
              </p>
            </Card>

            <Card className="rounded-2xl p-4">
              <h3
                className="text-lg font-semibold"
                style={{ color: "#274231" }}
              >
                Certifications
              </h3>
              <ul className="mt-2 text-sm list-disc list-inside">
                <li>Global Markets Trading – Standard Bank (Forage)</li>
                <li>Quantitative Research – JPMorgan Chase & Co. (Forage)</li>
                <li>Financial Modelling & Valuation – Udemy</li>
              </ul>
            </Card>

            <Card className="rounded-2xl p-4">
              <h3
                className="text-lg font-semibold"
                style={{ color: "#0b2340" }}
              >
                Interests
              </h3>
              <ul className="mt-2 text-sm list-disc list-inside">
                <li>Badminton (Competitive)</li>
                <li>Financial Markets Exploration</li>
                <li>Algorithmic Thinking</li>
                <li>Travel & Cultural Exploration</li>
              </ul>
            </Card>
          </aside>
        </main>

        <footer
          id="contact"
          className="mt-10 rounded-2xl p-6 shadow-inner"
          style={{ background: "#fffaf0" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h4 className="text-xl font-semibold">Get in touch</h4>
            <p className="mt-2 text-sm">
              For collaboration, consulting, or to request project code, reach
              out.
            </p>
            <div className="mt-4 flex items-center justify-center gap-4">
              <a
                href="mailto:Mihir.madkaikar@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border shadow-sm"
              >
                <Mail size={14} />
                <span className="text-sm">Mihir.madkaikar@gmail.com</span>
              </a>
              <a
                href="https://github.com/Mihir-Cap"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border shadow-sm"
              >
                <Github size={14} />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/mihir-madkaikar/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 border shadow-sm"
              >
                <Linkedin size={14} />
                <span className="text-sm">LinkedIn</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
