import { WorkflowStep } from "@/lib/types";

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    title: "Request a quote",
    description: "Share origin, destination and cargo details. You get a clear, all-in price within the hour.",
    highlight: "Within 60 minutes",
  },
  {
    step: 2,
    title: "We plan the route",
    description: "Our team picks the smartest mix of air, sea and road, and books everything for you.",
    highlight: "Optimal multi-modal",
  },
  {
    step: 3,
    title: "Pick-up & transit",
    description: "Track every milestone live on your dashboard, with alerts sent before you need to ask.",
    highlight: "Live GPS & telemetry",
  },
  {
    step: 4,
    title: "Delivered on time",
    description: "Proof of delivery arrives instantly. Invoices are simple, and there are no hidden fees.",
    highlight: "Instant digital POD",
  },
];
