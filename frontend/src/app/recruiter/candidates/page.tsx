import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { EmptyState } from "@/components/EmptyState";
import { Users } from "lucide-react";

export default function RecruiterCandidates() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex min-h-screen pt-[52px]">
        <Sidebar role="recruiter" />

        <div className="flex-1 bg-background overflow-hidden">
          <div className="px-5 py-4 border-b border-border-color bg-surface flex items-center justify-between">
            <div>
              <h1 className="font-display text-base font-bold text-text-primary tracking-tight">
                Candidates
              </h1>
              <p className="text-xs text-text-muted mt-0.5">
                AI-screened and ranked applicants
              </p>
            </div>
          </div>

          <EmptyState
            icon={<Users className="w-6 h-6" />}
            title="No candidates have applied yet"
            description="Post a job to start receiving applications. The agent will screen and rank candidates automatically."
          />
        </div>
      </div>
    </div>
  );
}
