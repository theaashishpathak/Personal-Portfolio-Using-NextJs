"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

type ViewMode = "visitor" | "admin";

type WorkflowStep = {
  id: string;
  number: string;
  title: string;
  visitor: {
    input: string;
    output: string;
    state: string;
  };
  admin: {
    input: string;
    output: string;
    state: string;
  };
};

const workflowSteps: WorkflowStep[] = [
  {
    id: "choose-service",
    number: "01",
    title: "Choose service",
    visitor: {
      input: "Select clinical category & consultation service.",
      output: "Filters eligible doctors associated with the service.",
      state: "service_selected",
    },
    admin: {
      input: "Create or edit service categories & descriptions in WP Admin.",
      output: "Publishes active services to the booking selector.",
      state: "service_active",
    },
  },
  {
    id: "choose-doctor",
    number: "02",
    title: "Choose doctor",
    visitor: {
      input: "Pick a doctor from the filtered service roster.",
      output: "Loads doctor schedule rules for availability lookup.",
      state: "doctor_selected",
    },
    admin: {
      input: "Assign doctor profiles to one or more service categories.",
      output: "Updates doctor-to-service mapping in plugin tables.",
      state: "roster_synced",
    },
  },
  {
    id: "check-availability",
    number: "03",
    title: "Check availability",
    visitor: {
      input: "Select preferred date and inspect open time slots.",
      output: "Displays available slots based on clinic schedule.",
      state: "slot_selected",
    },
    admin: {
      input: "Configure weekly working hours or blocked dates per doctor.",
      output: "Prevents unavailable slots from appearing on the frontend.",
      state: "schedule_published",
    },
  },
  {
    id: "submit-enquiry",
    number: "04",
    title: "Submit enquiry",
    visitor: {
      input: "Provide visitor name, contact details, and optional notes.",
      output: "Validates fields and records a structured enquiry.",
      state: "enquiry_pending",
    },
    admin: {
      input: "Receives structured enquiry record with service, doctor, and slot.",
      output: "Appears in the WP Admin enquiry queue for staff action.",
      state: "awaiting_review",
    },
  },
  {
    id: "admin-reviews",
    number: "05",
    title: "Admin reviews",
    visitor: {
      input: "Receives confirmation state / follow-up from clinic staff.",
      output: "Clear booking request status without duplicate submissions.",
      state: "enquiry_acknowledged",
    },
    admin: {
      input: "Staff reviews request and updates status (confirmed / rescheduled).",
      output: "Persists updated status in WordPress admin enquiry list.",
      state: "reviewed",
    },
  },
];

/**
 * Engineering Lab Demo 02 — Interactive Appointment Plugin Workflow Explorer.
 * Uses mock data to compare Visitor and WordPress Admin states.
 */
export function BookingWorkflow() {
  const [selectedStepId, setSelectedStepId] = useState<string>("choose-service");
  const [viewMode, setViewMode] = useState<ViewMode>("visitor");

  const activeStep =
    workflowSteps.find((step) => step.id === selectedStepId) ?? workflowSteps[0];
  const details = viewMode === "visitor" ? activeStep.visitor : activeStep.admin;

  return (
    <Card id="booking-workflow-explorer" className="space-y-6 p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="muted">Interactive workflow model</Badge>
            <Badge variant="accent">Mock data only</Badge>
          </div>
          <h2 className="text-2xl font-semibold text-text-primary">
            Demo 02 — Appointment Plugin Workflow Explorer
          </h2>
          <p className="max-w-[65ch] text-sm leading-[1.65] text-text-secondary">
            Step through how a healthcare booking requirement translates into
            visitor interactions and WordPress admin management states.
          </p>
        </div>

        <div
          role="group"
          aria-label="Switch workflow perspective"
          className="inline-flex shrink-0 rounded-xl border border-border bg-surface-soft p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === "visitor"}
            onClick={() => setViewMode("visitor")}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
              viewMode === "visitor"
                ? "bg-accent-strong text-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Visitor view
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "admin"}
            onClick={() => setViewMode("admin")}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
              viewMode === "admin"
                ? "bg-accent-strong text-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            Admin view
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Booking workflow steps"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {workflowSteps.map((step) => {
          const isSelected = step.id === activeStep.id;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedStepId(step.id)}
              className={`flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
                isSelected
                  ? "border-accent bg-surface-soft"
                  : "border-border bg-surface hover:border-border-strong"
              }`}
            >
              <span className="font-mono text-xs font-medium text-accent">
                {step.number}
              </span>
              <span className="text-sm font-semibold text-text-primary">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-live="polite"
        className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface-soft p-5 sm:grid-cols-3 sm:p-6"
      >
        <div className="space-y-1.5 rounded-xl border border-border bg-surface p-4">
          <p className="font-mono text-xs font-medium text-text-muted uppercase">
            {viewMode === "visitor" ? "Visitor input" : "Admin input"}
          </p>
          <p className="text-sm leading-[1.6] text-text-primary">
            {details.input}
          </p>
        </div>

        <div className="space-y-1.5 rounded-xl border border-border bg-surface p-4">
          <p className="font-mono text-xs font-medium text-text-muted uppercase">
            System output
          </p>
          <p className="text-sm leading-[1.6] text-text-secondary">
            {details.output}
          </p>
        </div>

        <div className="space-y-1.5 rounded-xl border border-border bg-surface p-4">
          <p className="font-mono text-xs font-medium text-text-muted uppercase">
            Expected state
          </p>
          <p className="font-mono text-sm font-medium text-accent-secondary">
            {details.state}
          </p>
        </div>
      </div>
    </Card>
  );
}
