import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import Loop from "@/components/Loop";
import Faq from "@/components/Faq";

const sides = [
  {
    href: "/seeker",
    title: "I am looking for a job",
    steps: ["Upload your resume", "The agent finds and scores matching roles", "You approve each application before it is sent"],
    action: "Open seeker workspace",
  },
  {
    href: "/recruiter",
    title: "I am hiring",
    steps: ["Post a role", "The agent screens and ranks applicants", "You decide who moves forward"],
    action: "Open recruiter workspace",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pt-[100px] pb-16">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-balance">
          Agents do the searching and sorting. You make the calls.
        </h1>
        <div className="mt-10 bg-surface border border-border-color rounded-lg divide-y divide-border-color">
          {sides.map((side) => (
            <section key={side.href} className="p-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <h2 className="text-lg font-semibold">{side.title}</h2>
                <ol className="mt-2 list-decimal pl-5 text-sm text-text-secondary space-y-1">
                  {side.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <Link href={side.href} className="justify-self-start bg-accent text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-accent-hover">
                {side.action}
              </Link>
            </section>
          ))}
        </div>
        <Loop />
        <Faq />
        <footer className="mt-20 border-t border-border-color pt-6 flex items-center gap-2 text-sm text-text-secondary">
          <img src="/logo.svg" alt="" width={20} height={20} /> HireLoop
        </footer>
      </main>
    </div>
  );
}
