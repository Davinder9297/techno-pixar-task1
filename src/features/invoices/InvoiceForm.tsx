import React, { useState, useCallback, memo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import type { Invoice, InvoiceItem } from '../../types/invoice';
import {
  calculateItemTotal,
  calculateSubtotal,
  calculateTaxAmount,
  calculateDiscountAmount,
  calculateGrandTotal,
} from '../../utils/calculations';
import { useAppDispatch, useAppSelector } from '../../hooks/store';
import { addInvoice, updateInvoice } from './invoiceSlice';

interface InvoiceFormProps {
  initialData?: Invoice | null;
  onClose: () => void;
}

const emptyItem = (): InvoiceItem => ({
  id: uuidv4(),
  description: '',
  quantity: 1,
  unitPrice: 0,
  total: 0,
});

// Memoized Table Row to prevent unnecessary re-renders
const InvoiceItemRow = memo(({ 
  item, 
  onItemChange, 
  onRemove 
}: { 
  item: InvoiceItem; 
  onItemChange: (id: string, field: keyof InvoiceItem, value: string | number) => void;
  onRemove: (id: string) => void;
}) => {
  return (
    <>
      {/* Desktop Row */}
      <tr className="hidden sm:table-row hover:bg-primary-50/20 transition-all duration-200">
        <td className="px-4 py-2">
          <input
            value={item.description}
            onChange={(e) => onItemChange(item.id, 'description', e.target.value)}
            placeholder="Description"
            className="w-full bg-transparent border-none focus:ring-0 text-slate-900 font-semibold text-xs tracking-tight placeholder:text-slate-200"
            required
          />
        </td>
        <td className="px-4 py-2">
          <input
            type="number"
            min="1"
            value={item.quantity === 0 ? '' : item.quantity}
            onChange={(e) => onItemChange(item.id, 'quantity', e.target.value === '' ? 0 : Number(e.target.value))}
            onFocus={(e) => e.target.select()}
            className="w-full text-center bg-white border border-slate-100 rounded-md py-1 text-xs font-bold focus:border-primary-500 focus:ring-0"
            required
          />
        </td>
        <td className="px-4 py-2">
          <div className="relative group/input">
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-300 font-bold text-xs">$</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={item.unitPrice === 0 ? '' : item.unitPrice}
              onChange={(e) => onItemChange(item.id, 'unitPrice', e.target.value === '' ? 0 : Number(e.target.value))}
              onFocus={(e) => e.target.select()}
              className="w-full pl-5 bg-white border border-slate-100 rounded-md py-1 text-xs font-bold focus:border-primary-500 focus:ring-0"
              required
            />
          </div>
        </td>
        <td className="px-4 py-2 text-right">
          <span className="font-bold text-slate-900 text-sm tracking-tighter">${item.total.toFixed(3)}</span>
        </td>
        <td className="px-4 py-2 text-right">
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="text-slate-200 hover:text-accent-600 transition-all p-1.5 rounded-lg hover:bg-accent-50"
          >
            <Trash2 className="h-4 w-4 stroke-[2px]" />
          </button>
        </td>
      </tr>

      {/* Mobile Card */}
      <div className="sm:hidden bg-white border border-slate-100 rounded-xl p-4 space-y-3 shadow-sm">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Description</label>
            <input
              value={item.description}
              onChange={(e) => onItemChange(item.id, 'description', e.target.value)}
              placeholder="What are you billing for?"
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 text-xs font-semibold focus:border-primary-500 outline-none"
              required
            />
          </div>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="mt-5 text-accent-500 p-2 rounded-lg bg-accent-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Qty</label>
            <input
              type="number"
              min="1"
              value={item.quantity === 0 ? '' : item.quantity}
              onChange={(e) => onItemChange(item.id, 'quantity', e.target.value === '' ? 0 : Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-100 rounded-lg px-2 py-2 text-xs font-bold text-center"
              required
            />
          </div>
          <div>
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Price</label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={item.unitPrice === 0 ? '' : item.unitPrice}
                onChange={(e) => onItemChange(item.id, 'unitPrice', e.target.value === '' ? 0 : Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-100 rounded-lg pl-5 pr-2 py-2 text-xs font-bold"
                required
              />
            </div>
          </div>
          <div className="text-right">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total</label>
            <div className="py-2 font-black text-slate-900 text-xs">${item.total.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </>
  );
});

InvoiceItemRow.displayName = 'InvoiceItemRow';

export const InvoiceForm: React.FC<InvoiceFormProps> = ({ initialData, onClose }) => {
  const dispatch = useAppDispatch();
  const invoices = useAppSelector((state) => state.invoices.invoices);

  const [formData, setFormData] = useState<Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>>(
    initialData || {
      clientName: '',
      date: new Date().toISOString().split('T')[0],
      items: [emptyItem()],
      taxPercentage: 0,
      discountPercentage: 0,
      subtotal: 0,
      taxAmount: 0,
      discountAmount: 0,
      grandTotal: 0,
      notes: '',
    }
  );

  // Calculate next serial invoice number
  const getNextInvoiceNumber = () => {
    if (invoices.length === 0) return 'INV-001';
    
    const numbers = invoices.map(inv => {
      const match = inv.invoiceNumber.match(/INV-(\d+)/);
      return match ? parseInt(match[1], 10) : 0;
    });
    
    const maxNumber = Math.max(...numbers);
    const nextNumber = maxNumber + 1;
    return `INV-${nextNumber.toString().padStart(3, '0')}`;
  };

  // Helper to calculate all totals at once
  const calculateTotals = (items: InvoiceItem[], taxPercent: number, discountPercent: number) => {
    const subtotal = calculateSubtotal(items);
    const taxAmount = calculateTaxAmount(subtotal, taxPercent);
    const discountAmount = calculateDiscountAmount(subtotal, discountPercent);
    const grandTotal = calculateGrandTotal(subtotal, taxAmount, discountAmount);

    return { subtotal, taxAmount, discountAmount, grandTotal };
  };

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      let val: string | number = value;
      if (name === 'taxPercentage' || name === 'discountPercentage') {
        // Keep input fields at 2 decimal places precision for the value itself
        val = Number(Number(value).toFixed(2));
      }
      const nextData = { ...prev, [name]: val };
      
      const totals = calculateTotals(
        nextData.items,
        name === 'taxPercentage' ? Number(val) : prev.taxPercentage,
        name === 'discountPercentage' ? Number(val) : prev.discountPercentage
      );

      return { ...nextData, ...totals };
    });
  }, []);

  const handleItemChange = useCallback((id: string, field: keyof InvoiceItem, value: string | number) => {
    setFormData((prev) => {
      const newItems = prev.items.map((item) => {
        if (item.id === id) {
          let val = value;
          if (field === 'unitPrice') {
            // Keep unit price input at 2 decimal places
            val = Number(Number(value).toFixed(2));
          }
          const updatedItem = { ...item, [field]: val };
          if (field === 'quantity' || field === 'unitPrice') {
            updatedItem.total = calculateItemTotal(
              field === 'quantity' ? Number(val) : item.quantity,
              field === 'unitPrice' ? Number(val) : item.unitPrice
            );
          }
          return updatedItem;
        }
        return item;
      });

      const totals = calculateTotals(newItems, prev.taxPercentage, prev.discountPercentage);
      return { ...prev, items: newItems, ...totals };
    });
  }, []);

  const addItem = useCallback(() => {
    setFormData((prev) => {
      const newItems = [...prev.items, emptyItem()];
      const totals = calculateTotals(newItems, prev.taxPercentage, prev.discountPercentage);
      return { ...prev, items: newItems, ...totals };
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setFormData((prev) => {
      const newItems = prev.items.filter((item) => item.id !== id);
      const totals = calculateTotals(newItems, prev.taxPercentage, prev.discountPercentage);
      return { ...prev, items: newItems, ...totals };
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const invoiceData: Invoice = {
      ...formData,
      id: initialData?.id || uuidv4(),
      invoiceNumber: initialData?.invoiceNumber || getNextInvoiceNumber(),
      status: initialData?.status || 'Draft',
    };

    if (initialData) {
      dispatch(updateInvoice(invoiceData));
    } else {
      dispatch(addInvoice(invoiceData));
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-zoom-in p-6">
      {/* Internal Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900 uppercase tracking-tight">
            {initialData ? 'Update Invoice' : 'New Invoice'}
          </h2>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">
            {initialData ? `Editing ${initialData.invoiceNumber}` : 'Create a new billing document'}
          </p>
        </div>
        <button 
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 transition-colors p-2"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Header Info */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
        <Input
          label="Client Details"
          name="clientName"
          value={formData.clientName}
          onChange={handleInputChange}
          placeholder="Client name"
          required
          className="h-9 text-xs font-semibold rounded-lg border-slate-200"
        />
        <Input
          label="Billing Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleInputChange}
          required
          className="h-9 text-xs font-semibold rounded-lg border-slate-200"
        />
      </div>

      {/* Items Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Billing Items</h3>
          <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            onClick={addItem}
            className="text-primary-600 hover:bg-primary-50 rounded-lg text-[9px] font-bold uppercase tracking-widest px-3 h-8"
          >
            <Plus className="mr-1 h-3.5 w-3.5" /> Add Item
          </Button>
        </div>
        
        <div className="overflow-hidden border border-slate-100 rounded-xl sm:rounded-2xl bg-white shadow-sm">
          <table className="w-full text-left hidden sm:table">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-4 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest">Description</th>
                <th className="px-4 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest text-center w-24">Qty</th>
                <th className="px-4 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest w-32">Price</th>
                <th className="px-4 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest text-right w-32">Total</th>
                <th className="px-4 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest text-right w-16"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {formData.items.map((item) => (
                <InvoiceItemRow
                  key={item.id}
                  item={item}
                  onItemChange={handleItemChange}
                  onRemove={removeItem}
                />
              ))}
            </tbody>
          </table>

          {/* Mobile Items List */}
          <div className="sm:hidden p-3 space-y-3 bg-slate-50/30">
            {formData.items.map((item) => (
              <InvoiceItemRow
                key={item.id}
                item={item}
                onItemChange={handleItemChange}
                onRemove={removeItem}
              />
            ))}
            {formData.items.length === 0 && (
              <div className="text-center py-8">
                <p className="text-slate-400 text-xs italic">No items added yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Totals and Notes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="px-1">
            <h4 className="text-[8px] font-bold text-slate-400 uppercase tracking-[0.2em]">Notes</h4>
          </div>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            className="w-full rounded-xl border border-slate-200 p-4 text-xs font-medium focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none min-h-[100px] bg-slate-50/50"
            placeholder="Terms or notes..."
          />
        </div>

        <div className="rounded-2xl bg-slate-950 p-6 space-y-4 shadow-lg relative overflow-hidden group">
          <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl" />
          
          <div className="relative space-y-3">
            <div className="flex justify-between items-center text-slate-500 font-bold uppercase tracking-[0.2em] text-[8px]">
              <span>Subtotal</span>
              <span className="text-white text-sm tracking-tighter">${formData.subtotal.toFixed(3)}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-primary-500 uppercase tracking-[0.2em]">Tax (%)</label>
                <input
                  type="number"
                  name="taxPercentage"
                  step="0.01"
                  value={formData.taxPercentage}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-white font-bold focus:border-primary-500 focus:ring-0 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold text-secondary-500 uppercase tracking-[0.2em]">Discount (%)</label>
                <input
                  type="number"
                  name="discountPercentage"
                  step="0.01"
                  value={formData.discountPercentage}
                  onChange={handleInputChange}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-white font-bold focus:border-secondary-500 focus:ring-0 text-sm"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-slate-500 font-bold uppercase tracking-[0.2em] text-[8px]">
                <span>Tax</span>
                <span className="text-primary-400 font-semibold text-xs">+ ${formData.taxAmount.toFixed(3)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-500 font-bold uppercase tracking-[0.2em] text-[8px]">
                <span>Discount</span>
                <span className="text-accent-400 font-semibold text-xs">- ${formData.discountAmount.toFixed(3)}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-col gap-1">
              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.3em]">Grand Total</span>
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-white uppercase tracking-tighter">Total Due</span>
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200 tracking-tighter leading-none">
                  ${formData.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-slate-100">
        <Button 
          type="button" 
          variant="ghost" 
          onClick={onClose} 
          className="order-2 sm:order-1 rounded-lg font-bold uppercase tracking-widest text-[8px] h-10 px-6 hover:bg-slate-100 w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          size="sm" 
          className="order-1 sm:order-2 rounded-lg font-bold uppercase tracking-widest text-[9px] h-10 px-10 bg-primary-600 hover:bg-primary-700 shadow-md w-full sm:w-auto"
        >
          <Save className="mr-1.5 h-4 w-4 stroke-[3.5px]" /> {initialData ? 'Update' : 'Generate'}
        </Button>
      </div>
    </form>
);
};
