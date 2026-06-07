export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  date: string;
  items: InvoiceItem[];
  taxPercentage: number;
  discountPercentage: number;
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  grandTotal: number;
  status: InvoiceStatus;
  notes?: string;
}

export interface InvoiceState {
  invoices: Invoice[];
  loading: boolean;
  error: string | null;
}
