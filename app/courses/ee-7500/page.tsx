import { ExternalLink, FileText } from "lucide-react";
import { Metadata } from "next";
import Section from "../../components/Section";

export const metadata: Metadata = {
  title: "EE 7500 - Omkar Patil",
  description: "Course materials for EE 7500: Nonlinear, Adaptive, and Learning-Based Control of Robots.",
  alternates: {
    canonical: "/courses/ee-7500",
  },
};

interface CourseMaterial {
  label: string;
  title: string;
  href: string;
  date?: string;
}

const courseRoot = "/Courses/EE7500_Fall2026_PDFs";

const lectures: CourseMaterial[] = [
  { label: "Lecture 1", title: "Motivation, Dynamical Systems, and Linearization", date: "Aug. 24, 2026", href: `${courseRoot}/lectures/ee7500_week1_lec1_2026-08-24_mon.pdf` },
  { label: "Lecture 2", title: "Nonlinearity, Continued, and Mathematical Preliminaries", date: "Aug. 26, 2026", href: `${courseRoot}/lectures/ee7500_week1_lec2_2026-08-26_wed.pdf` },
  { label: "Lecture 3", title: "Definitions of Stability and Lyapunov's Theorem for Uniform Stability", date: "Aug. 31, 2026", href: `${courseRoot}/lectures/ee7500_week2_lec3_2026-08-31_mon.pdf` },
  { label: "Lecture 4", title: "Comparison Functions and Theorems for Asymptotic and Exponential Stability", date: "Sept. 2, 2026", href: `${courseRoot}/lectures/ee7500_week2_lec4_2026-09-02_wed.pdf` },
  { label: "Lecture 5", title: "Examples of Lyapunov Arguments", date: "Sept. 9, 2026", href: `${courseRoot}/lectures/ee7500_week3_lec5_2026-09-09_wed.pdf` },
  { label: "Lecture 6", title: "More Examples and LaSalle's Invariance Principle", date: "Sept. 14, 2026", href: `${courseRoot}/lectures/ee7500_week4_lec6_2026-09-14_mon.pdf` },
  { label: "Lecture 7", title: "Barbalat's Lemma, the LaSalle-Yoshizawa Theorem, and the Pendulum", date: "Sept. 16, 2026", href: `${courseRoot}/lectures/ee7500_week4_lec7_2026-09-16_wed.pdf` },
  { label: "Lecture 8", title: "Gradient Flow and Consensus", date: "Sept. 21, 2026", href: `${courseRoot}/lectures/ee7500_week5_lec8_2026-09-21_mon.pdf` },
  { label: "Lecture 9", title: "Boundedness and Ultimate Boundedness", date: "Sept. 23, 2026", href: `${courseRoot}/lectures/ee7500_week5_lec9_2026-09-23_wed.pdf` },
  { label: "Lecture 10", title: "Ultimate Boundedness, Continued", date: "Oct. 5, 2026", href: `${courseRoot}/lectures/ee7500_week6_lec10_2026-10-05_mon.pdf` },
  { label: "Lecture 11", title: "Second-Order Systems and the Filtered Error", date: "Oct. 7, 2026", href: `${courseRoot}/lectures/ee7500_week6_lec11_2026-10-07_wed.pdf` },
  { label: "Lecture 12", title: "Euler-Lagrange Systems: Matrix Form and Tracking", date: "Oct. 12, 2026", href: `${courseRoot}/lectures/ee7500_week7_lec12_2026-10-12_mon.pdf` },
  { label: "Lecture 13", title: "Backstepping", date: "Oct. 14, 2026", href: `${courseRoot}/lectures/ee7500_week7_lec13_2026-10-14_wed.pdf` },
  { label: "Lecture 14", title: "Adaptive Control: A First Design", date: "Oct. 19, 2026", href: `${courseRoot}/lectures/ee7500_week8_lec14_2026-10-19_mon.pdf` },
  { label: "Lecture 15", title: "Adaptive Control of Euler-Lagrange Systems", date: "Oct. 26, 2026", href: `${courseRoot}/lectures/ee7500_week9_lec15_2026-10-26_mon.pdf` },
  { label: "Lecture 16", title: "Sigma-Modification", date: "Oct. 28, 2026", href: `${courseRoot}/lectures/ee7500_week9_lec16_2026-10-28_wed.pdf` },
  { label: "Lecture 17", title: "Online Parameter Estimation and Persistence of Excitation", date: "Nov. 2, 2026", href: `${courseRoot}/lectures/ee7500_week10_lec17_2026-11-02_mon.pdf` },
  { label: "Lecture 18", title: "Regularization, Least Squares, and Concurrent Learning", date: "Nov. 4, 2026", href: `${courseRoot}/lectures/ee7500_week10_lec18_2026-11-04_wed.pdf` },
  { label: "Lecture 19", title: "Learning Without Persistent Excitation", date: "Nov. 9, 2026", href: `${courseRoot}/lectures/ee7500_week11_lec19_2026-11-09_mon.pdf` },
  { label: "Lecture 20", title: "Filtered Regression Models and Composite Adaptive Control", date: "Nov. 11, 2026", href: `${courseRoot}/lectures/ee7500_week11_lec20_2026-11-11_wed.pdf` },
  { label: "Lecture 21", title: "Error Models and Neural Networks", date: "Nov. 16, 2026", href: `${courseRoot}/lectures/ee7500_week12_lec21_2026-11-16_mon.pdf` },
  { label: "Lecture 22", title: "From a Trained Network to an Adaptive Deep Network", date: "Nov. 18, 2026", href: `${courseRoot}/lectures/ee7500_week12_lec22_2026-11-18_wed.pdf` },
  { label: "Lecture 23", title: "Online Identification with a Deep Network", date: "Nov. 23, 2026", href: `${courseRoot}/lectures/ee7500_week13_lec23_2026-11-23_mon.pdf` },
  { label: "Lecture 24", title: "The Lyapunov-Based Law for a Deep Network", date: "Nov. 30, 2026", href: `${courseRoot}/lectures/ee7500_week14_lec24_2026-11-30_mon.pdf` },
  { label: "Lecture 25", title: "Forward Invariance, Control Barrier Functions, Projection, and Passivity", date: "Dec. 2, 2026", href: `${courseRoot}/lectures/ee7500_week14_lec25_2026-12-02_wed.pdf` },
];

const homeworks: CourseMaterial[] = [
  { label: "Homework 1", title: "Homework 1", href: `${courseRoot}/assignments/assignment1.pdf` },
  { label: "Homework 2", title: "Homework 2", href: `${courseRoot}/assignments/assignment2.pdf` },
  { label: "Homework 3", title: "Homework 3", href: `${courseRoot}/assignments/assignment3.pdf` },
  { label: "Homework 4", title: "Homework 4", href: `${courseRoot}/assignments/assignment4.pdf` },
];

const homeworkSolutions: CourseMaterial[] = [
  { label: "Homework 1", title: "Homework 1 Solutions", href: `${courseRoot}/assignments/assignment1_solutions.pdf` },
  { label: "Homework 2", title: "Homework 2 Solutions", href: `${courseRoot}/assignments/assignment2_solutions.pdf` },
  { label: "Homework 3", title: "Homework 3 Solutions", href: `${courseRoot}/assignments/assignment3_solutions.pdf` },
];

const exams: CourseMaterial[] = [
  { label: "Exam 1", title: "Exam 1", href: `${courseRoot}/exams/ee7500_exam1.pdf` },
  { label: "Exam 1", title: "Exam 1, Version 2", href: `${courseRoot}/exams/ee7500_exam1_v2.pdf` },
  { label: "Exam 1", title: "Exam 1 Makeup", href: `${courseRoot}/exams/ee7500_exam1_makeup.pdf` },
  { label: "Exam 1", title: "Exam 1 Sample", href: `${courseRoot}/exams/ee7500_exam1_sample.pdf` },
  { label: "Exam 2", title: "Exam 2", href: `${courseRoot}/exams/ee7500_exam2.pdf` },
];

const examSolutions: CourseMaterial[] = [
  { label: "Exam 1", title: "Exam 1 Solutions", href: `${courseRoot}/exams/ee7500_exam1_key.pdf` },
  { label: "Exam 1", title: "Exam 1, Version 2 Solutions", href: `${courseRoot}/exams/ee7500_exam1_v2_key.pdf` },
  { label: "Exam 1", title: "Exam 1 Makeup Solutions", href: `${courseRoot}/exams/ee7500_exam1_makeup_key.pdf` },
  { label: "Exam 1", title: "Exam 1 Sample Solutions", href: `${courseRoot}/exams/ee7500_exam1_sample_key.pdf` },
  { label: "Exam 2", title: "Exam 2 Solutions", href: `${courseRoot}/exams/ee7500_exam2_key.pdf` },
];

interface MaterialsTableProps {
  caption: string;
  materials: CourseMaterial[];
  showDates?: boolean;
}

function MaterialsTable({ caption, materials, showDates = false }: MaterialsTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border-soft)] bg-[var(--panel)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-[var(--surface-strong)] text-[var(--text)]">
            <tr>
              <th scope="col" className="w-32 px-4 py-3 font-semibold">Item</th>
              <th scope="col" className="px-4 py-3 font-semibold">Topic</th>
              {showDates && <th scope="col" className="w-36 px-4 py-3 font-semibold">Date</th>}
              <th scope="col" className="w-32 px-4 py-3 font-semibold">PDF</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-soft)]">
            {materials.map((material) => (
              <tr key={material.href} className="transition-colors hover:bg-[var(--surface-weak)]">
                <th scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-[var(--text)]">{material.label}</th>
                <td className="px-4 py-3 text-[var(--muted)]">{material.title}</td>
                {showDates && <td className="whitespace-nowrap px-4 py-3 text-[var(--muted)]">{material.date}</td>}
                <td className="px-4 py-3">
                  <a
                    href={material.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]"
                  >
                    <FileText aria-hidden="true" className="h-4 w-4" />
                    Open
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function EE7500Page() {
  return (
    <main className="container min-h-screen py-2 pb-16">
      <Section title="EE 7500" subtitle="Fall 2026">
        <div className="border-l-4 border-[var(--gold)] pl-5">
          <h1 className="font-display text-3xl leading-tight text-[var(--text)] md:text-4xl">
            Nonlinear, Adaptive, and Learning-Based Control of Robots
          </h1>
          <a
            href={`${courseRoot}/syllabus/syllabus.pdf`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]"
          >
            <FileText aria-hidden="true" className="h-4 w-4" />
            Course syllabus
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-10 space-y-10">
          <section aria-labelledby="lectures-heading">
            <h2 id="lectures-heading" className="mb-4 text-section-title">Lectures</h2>
            <a
              href={`${courseRoot}/lectures/ee7500_complete_lecture_notes.pdf`}
              target="_blank"
              rel="noreferrer"
              className="mb-4 inline-flex items-center gap-2 rounded border border-[var(--border-soft)] bg-[var(--panel)] px-4 py-3 font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
            >
              <FileText aria-hidden="true" className="h-4 w-4" />
              Complete lecture notes (Lectures 1-25)
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
            <MaterialsTable caption="EE 7500 lectures" materials={lectures} showDates />
          </section>

          <section aria-labelledby="homework-heading">
            <h2 id="homework-heading" className="mb-4 text-section-title">Homework</h2>
            <MaterialsTable caption="EE 7500 homework assignments" materials={homeworks} />
          </section>

          <section aria-labelledby="homework-solutions-heading">
            <h2 id="homework-solutions-heading" className="mb-4 text-section-title">Homework Solutions</h2>
            <MaterialsTable caption="EE 7500 homework solutions" materials={homeworkSolutions} />
          </section>

          <section aria-labelledby="exams-heading">
            <h2 id="exams-heading" className="mb-4 text-section-title">Exams</h2>
            <MaterialsTable caption="EE 7500 exams" materials={exams} />
          </section>

          <section aria-labelledby="exam-solutions-heading">
            <h2 id="exam-solutions-heading" className="mb-4 text-section-title">Exam Solutions</h2>
            <MaterialsTable caption="EE 7500 exam solutions" materials={examSolutions} />
          </section>
        </div>
      </Section>
    </main>
  );
}