export interface QuotationItem {
  id: string; // e.g., "QT-2026-9041"
  inquiryRef?: string;
  origin: string;
  originCode?: string;
  destination: string;
  destinationCode?: string;
  mode: string;
  carrier: string;
  flightOrVessel?: string;
  weight: string;
  volume: string;
  commodity: string;
  transitTime: string;
  validUntil: string;
  baseRate: number;
  fuelSurcharge: number;
  handlingFee: number;
  customsFee: number;
  totalRate: number;
  currency: string;
  status: "Ready to Finalize" | "Finalized" | "Under Review";
  notes: string;
  finalizedAt?: string;
  assignedWaybill?: string;
}

export interface InvoiceLineItem {
  name: string;
  description: string;
  amount: number;
}

export interface InvoiceItem {
  id: string; // e.g. "INV-2026-1048"
  shipmentId: string; // e.g. "EF-88102"
  description: string;
  amount: number;
  currency: string;
  issueDate: string;
  dueDate: string;
  paidDate?: string;
  status: "Paid" | "Payment Due" | "Overdue";
  paymentMethod?: string;
  items: InvoiceLineItem[];
}
