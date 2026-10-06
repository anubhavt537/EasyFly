"use server";

import { QuoteSubmissionResult } from "@/lib/types";

export async function submitQuoteAction(
  prevState: QuoteSubmissionResult | null,
  formData: FormData
): Promise<QuoteSubmissionResult> {
  // Simulate network/server latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  const fullName = (formData.get("fullName") as string)?.trim();
  const workEmail = (formData.get("workEmail") as string)?.trim();
  const service = (formData.get("service") as string)?.trim();
  const shippingFrom = (formData.get("shippingFrom") as string)?.trim();
  const shippingTo = (formData.get("shippingTo") as string)?.trim();
  const weight = (formData.get("weight") as string)?.trim() || "Standard cargo";
  void weight;

  const errors: Record<string, string> = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!workEmail || !emailRegex.test(workEmail)) {
    errors.workEmail = "Please enter a valid business email address.";
  }

  if (!service) {
    errors.service = "Please select a freight mode.";
  }

  if (!shippingFrom || shippingFrom.length < 2) {
    errors.shippingFrom = "Origin city or port is required.";
  }

  if (!shippingTo || shippingTo.length < 2) {
    errors.shippingTo = "Destination city or port is required.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors in the quote form.",
      errors,
    };
  }

  const quoteId = `EFQ-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    success: true,
    message: `Thank you, ${fullName}! Your quote request has been received. Our freight specialist will email an itemised quote to ${workEmail} within one business hour.`,
    quoteId,
  };
}
