import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Invoice, InvoiceState, InvoiceStatus } from '../../types/invoice';
import { v4 as uuidv4 } from 'uuid';

const initialState: InvoiceState = {
  invoices: [
    {
      id: uuidv4(),
      invoiceNumber: 'INV-001',
      clientName: 'Acme Corp',
      date: new Date().toISOString().split('T')[0],
      items: [
        {
          id: uuidv4(),
          description: 'Web Development Services',
          quantity: 1,
          unitPrice: 1500,
          total: 1500,
        },
      ],
      taxPercentage: 10,
      discountPercentage: 5,
      subtotal: 1500,
      taxAmount: 150,
      discountAmount: 75,
      grandTotal: 1575,
      status: 'Paid',
    },
    {
      id: uuidv4(),
      invoiceNumber: 'INV-002',
      clientName: 'Globex Corporation',
      date: new Date().toISOString().split('T')[0],
      items: [
        {
          id: uuidv4(),
          description: 'UI/UX Design',
          quantity: 10,
          unitPrice: 80,
          total: 800,
        },
      ],
      taxPercentage: 8,
      discountPercentage: 0,
      subtotal: 800,
      taxAmount: 64,
      discountAmount: 0,
      grandTotal: 864,
      status: 'Draft',
    },
  ],
  loading: false,
  error: null,
};

const invoiceSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
    addInvoice: (state, action: PayloadAction<Invoice>) => {
      state.invoices.unshift(action.payload);
    },
    updateInvoice: (state, action: PayloadAction<Invoice>) => {
      const index = state.invoices.findIndex((inv) => inv.id === action.payload.id);
      if (index !== -1) {
        state.invoices[index] = action.payload;
      }
    },
    deleteInvoice: (state, action: PayloadAction<string>) => {
      state.invoices = state.invoices.filter((inv) => inv.id !== action.payload);
    },
    updateInvoiceStatus: (
      state,
      action: PayloadAction<{ id: string; status: InvoiceStatus }>
    ) => {
      const invoice = state.invoices.find((inv) => inv.id === action.payload.id);
      if (invoice) {
        invoice.status = action.payload.status;
      }
    },
  },
});

export const { addInvoice, updateInvoice, deleteInvoice, updateInvoiceStatus } =
  invoiceSlice.actions;
export default invoiceSlice.reducer;
