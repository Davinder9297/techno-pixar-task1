import React from 'react';
import { Printer } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import type { Invoice } from '../../types/invoice';

interface InvoicePreviewProps {
  invoice: Invoice;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-6 animate-zoom-in print:p-0 print:bg-white">
      {/* Actions Bar - Hidden in print */}
      <div className="flex items-center justify-between print:hidden bg-slate-50 p-3 rounded-xl border border-slate-100 shadow-inner">
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={handlePrint} className="rounded-lg border-slate-200 text-slate-600 bg-white hover:bg-slate-50 shadow-sm px-4 py-2 text-[10px]">
            <Printer className="mr-1.5 h-4 w-4" /> Print
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-xl print:shadow-none print:border-none relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-[80px] -mr-32 -mt-32" />
        {/* Decorative Header */}
        <div className="h-2.5 bg-gradient-to-r from-primary-500 via-secondary-600 to-accent-500" />
        
        <div className="p-6 sm:p-16 relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between gap-8 mb-12">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="bg-white p-1 rounded-xl shadow-md border border-slate-100">
                  <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tighter">TechnoPixar</h2>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 font-bold text-[9px] uppercase tracking-widest">Office Address</p>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  123 Business Avenue, Tech City<br />
                  Digital State, 56789<br />
                  contact@technopixar.com
                </p>
              </div>
            </div>
            <div className="text-center sm:text-right flex flex-col items-center sm:items-end">
              <h1 className="text-4xl font-black text-slate-200 mb-4 uppercase tracking-tighter select-none">Invoice</h1>
              <div className="space-y-1.5 w-full">
                <div className="flex items-center gap-2 justify-center sm:justify-end">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Invoice No.</span>
                  <p className="text-slate-900 font-black text-base tracking-tight">#{invoice.invoiceNumber}</p>
                </div>
                <div className="flex items-center gap-2 justify-center sm:justify-end">
                  <span className="text-slate-400 font-bold uppercase tracking-widest text-[9px]">Issued</span>
                  <p className="text-slate-600 font-bold text-xs">{invoice.date}</p>
                </div>
                <div className="mt-4">
                  <Badge variant={invoice.status === 'Paid' ? 'success' : invoice.status === 'Sent' ? 'info' : 'warning'} className="text-[9px] px-4 py-1 rounded-lg">
                    {invoice.status}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Billing Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="text-center sm:text-left">
              <h4 className="text-[9px] font-black text-primary-600 uppercase tracking-[0.2em] mb-3">Bill To:</h4>
              <p className="text-xl font-black text-slate-900 tracking-tight">{invoice.clientName}</p>
              <p className="text-slate-500 text-xs mt-1.5 font-medium italic leading-relaxed">Verified Client Account<br />Tax ID: GB-123456789</p>
            </div>
            <div className="text-center sm:text-right flex flex-col items-center sm:items-end">
              <h4 className="text-[9px] font-black text-primary-600 uppercase tracking-[0.2em] mb-3">Payment:</h4>
              <div className="space-y-0.5">
                <p className="text-xs text-slate-600 font-bold">Tech Bank International</p>
                <p className="text-[10px] text-slate-500 font-medium">Acc: **** 1234 / SWIFT: TPIXAR</p>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="mb-12 overflow-x-auto -mx-6 sm:mx-0">
            <div className="min-w-[600px] px-6 sm:px-0">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-slate-900">
                    <th className="py-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Item</th>
                    <th className="py-4 text-center text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] w-20">Qty</th>
                    <th className="py-4 text-right text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] w-32">Rate</th>
                    <th className="py-4 text-right text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] w-36">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {invoice.items.map((item) => (
                    <tr key={item.id} className="group">
                      <td className="py-6">
                        <p className="text-slate-900 font-black text-base tracking-tight">{item.description}</p>
                        <p className="text-slate-400 text-[10px] mt-0.5 font-medium italic">Standard service fulfillment</p>
                      </td>
                      <td className="py-6 text-center text-slate-600 font-bold text-sm">{item.quantity}</td>
                      <td className="py-6 text-right text-slate-600 font-bold text-sm">${item.unitPrice.toFixed(3)}</td>
                      <td className="py-6 text-right">
                        <span className="text-slate-900 font-black text-lg tracking-tight">${item.total.toFixed(3)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="flex justify-end pt-8 border-t border-slate-100">
            <div className="w-full sm:w-72 space-y-3">
              <div className="flex justify-between text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                <span>Subtotal</span>
                <span className="text-slate-900">${invoice.subtotal.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                <span>Tax ({invoice.taxPercentage}%)</span>
                <span className="text-primary-600">+ ${invoice.taxAmount.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                <span>Discount ({invoice.discountPercentage}%)</span>
                <span className="text-accent-600">- ${invoice.discountAmount.toFixed(3)}</span>
              </div>
              <div className="flex justify-between pt-6 border-t-2 border-slate-900 items-baseline">
                <span className="text-lg font-black text-slate-900 uppercase tracking-tighter">Total Due</span>
                <span className="text-2xl sm:text-4xl font-black text-primary-600 tracking-tighter leading-none">
                  ${invoice.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Notes */}
          {invoice.notes && (
            <div className="mt-16 p-6 rounded-2xl bg-slate-50 border-l-4 border-primary-500">
              <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Notes:</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{invoice.notes}</p>
            </div>
          )}

          <div className="mt-20 text-center space-y-1">
            <p className="text-base font-black text-slate-900 tracking-tighter">Thank you for your business!</p>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Generated by TechnoPixar Smart Billing</p>
          </div>
        </div>
      </div>
    </div>
  );
};
