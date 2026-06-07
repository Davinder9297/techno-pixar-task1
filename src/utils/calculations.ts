import type { InvoiceItem } from '../types/invoice';

export const calculateItemTotal = (quantity: number, unitPrice: number): number => {
  return Number((quantity * unitPrice).toFixed(3));
};

export const calculateSubtotal = (items: InvoiceItem[]): number => {
  return Number(items.reduce((sum, item) => sum + item.total, 0).toFixed(3));
};

export const calculateTaxAmount = (subtotal: number, taxPercentage: number): number => {
  return Number(((subtotal * taxPercentage) / 100).toFixed(3));
};

export const calculateDiscountAmount = (subtotal: number, discountPercentage: number): number => {
  return Number(((subtotal * discountPercentage) / 100).toFixed(3));
};

export const calculateGrandTotal = (
  subtotal: number,
  taxAmount: number,
  discountAmount: number
): number => {
  return Number((subtotal + taxAmount - discountAmount).toFixed(3));
};
