import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import Section from "../components/Section";

export const metadata: Metadata = {
  title: "Courses - Omkar Patil",
  description: "Courses taught by Omkar Patil in control systems, robotics, and machine learning.",
  alternates: {
    canonical: "/courses",
  },
};

export default function CoursesPage() {
  return (
    <main className="container min-h-screen py-2 pb-16">
      <Section
        title="Courses"
        subtitle="Courses in control systems, robotics, and machine learning."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/courses/ee-7500"
            className="group rounded-lg border border-[var(--border-soft)] bg-[var(--panel)] p-5 transition-colors hover:border-[var(--accent)]"
          >
            <p className="text-sm font-semibold uppercase text-[var(--accent)]">EE 7500 · Fall 2026</p>
            <h2 className="mt-2 text-card-title text-xl leading-snug text-[var(--text)]">
              Nonlinear, Adaptive, and Learning-Based Control of Robots
            </h2>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
              View course materials
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </Section>
    </main>
  );
}