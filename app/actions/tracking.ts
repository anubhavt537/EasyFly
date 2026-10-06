"use server";

import { getShipmentByCode } from "@/lib/data/shipments";
import { ShipmentData } from "@/lib/types";

export interface TrackingActionResult {
  success: boolean;
  message?: string;
  data?: ShipmentData;
}

export async function lookupShipmentAction(
  code: string
): Promise<TrackingActionResult> {
  // Simulate database lookup latency
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (!code || code.trim().length === 0) {
    return {
      success: false,
      message: "Please enter a valid shipment tracking number (e.g. EF-20418).",
    };
  }

  const shipment = getShipmentByCode(code);
  if (!shipment) {
    return {
      success: false,
      message: `No active shipment record found for "${code}". Try sample tracking ID "EF-20418".`,
    };
  }

  return {
    success: true,
    data: shipment,
  };
}
