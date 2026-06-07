import { useState, useMemo } from 'react';
import { Edit2, Eye, Trash2, Plus, ArrowUpDown, ChevronUp, ChevronDown, Search as SearchIcon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/store';
import { useDebounce } from '../../hooks/useDebounce';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { Badge } from '../../components/ui/Badge';
import { Pagination } from '../../components/ui/Pagination';
import { deleteInvoice, updateInvoiceStatus } from './invoiceSlice';
import type { Invoice, InvoiceStatus } from '../../types/invoice';
import { InvoiceForm } from './InvoiceForm';
import { InvoicePreview } from './InvoicePreview';

type SortField = 'date' | 'clientName' | 'grandTotal' | 'invoiceNumber';
type SortOrder = 'asc' | 'desc';

export const InvoiceList: React.FC = () => {
  const dispatch = useAppDispatch();
  const invoices = useAppSelector((state) => state.invoices.invoices);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  // Delete Confirmation State
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [invoiceToDelete, setInvoiceToDelete] = useState<string | null>(null);
  
  // Search, Sort, Pagination state
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filtered and Sorted Invoices
  const filteredInvoices = useMemo(() => {
    return invoices
      .filter(inv => 
        inv.clientName.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
        inv.invoiceNumber.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
      )
      .sort((a, b) => {
        const factor = sortOrder === 'asc' ? 1 : -1;
        if (sortField === 'grandTotal') return (a.grandTotal - b.grandTotal) * factor;
        return a[sortField].localeCompare(b[sortField]) * factor;
      });
  }, [invoices, debouncedSearchQuery, sortField, sortOrder]);

  // Paginated Invoices
  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage);
  const paginatedInvoices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredInvoices.slice(start, start + itemsPerPage);
  }, [filteredInvoices, currentPage]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleEdit = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsFormOpen(true);
  };

  const handleView = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsPreviewOpen(true);
  };

  const handleDelete = (id: string) => {
    setInvoiceToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (invoiceToDelete) {
      dispatch(deleteInvoice(invoiceToDelete));
      setInvoiceToDelete(null);
    }
  };

  const handleStatusChange = (id: string, status: InvoiceStatus) => {
    dispatch(updateInvoiceStatus({ id, status }));
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />;
    return sortOrder === 'asc' ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />;
  };

  return (
    <div className="space-y-4 animate-slide-in-bottom">
      <Card className="rounded-3xl border-none shadow-md overflow-hidden bg-white/80 backdrop-blur-xl border border-white/20">
        <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
          <div className="relative w-full sm:max-w-sm group">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
            <input
              type="text"
              placeholder="Search invoices..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none shadow-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 sm:flex-none flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-100 shadow-sm">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest pl-2">Count:</span>
              <Badge variant="info" className="text-[10px] px-2 py-0.5 rounded-md bg-primary-600 text-white border-none">{filteredInvoices.length}</Badge>
            </div>
            <Button 
              size="sm" 
              className="flex-1 sm:flex-none rounded-lg h-9 px-4 text-[9px] font-bold uppercase tracking-widest bg-primary-600 hover:bg-primary-700 shadow-md transition-all active:scale-95"
              onClick={() => { setSelectedInvoice(null); setIsFormOpen(true); }}
            >
              <Plus className="mr-1.5 h-3.5 w-3.5 stroke-[3px]" /> 
              Create New
            </Button>
          </div>
        </div>

        <CardContent className="p-0 overflow-x-auto">
          <div className="min-w-full sm:min-w-[800px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th 
                    className="px-4 sm:px-6 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-primary-600 transition-colors"
                    onClick={() => toggleSort('invoiceNumber')}
                  >
                    <div className="flex items-center"># Invoice <SortIcon field="invoiceNumber" /></div>
                  </th>
                  <th 
                    className="px-4 sm:px-6 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-primary-600 transition-colors"
                    onClick={() => toggleSort('clientName')}
                  >
                    <div className="flex items-center">Client <SortIcon field="clientName" /></div>
                  </th>
                  <th 
                    className="px-4 sm:px-6 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-primary-600 transition-colors"
                    onClick={() => toggleSort('date')}
                  >
                    <div className="flex items-center">Date <SortIcon field="date" /></div>
                  </th>
                  <th 
                    className="px-4 sm:px-6 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-primary-600 transition-colors"
                    onClick={() => toggleSort('grandTotal')}
                  >
                    <div className="flex items-center text-right justify-end">Amount <SortIcon field="grandTotal" /></div>
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="px-4 sm:px-6 py-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="bg-slate-100 p-4 rounded-xl shadow-inner">
                          <SearchIcon className="h-8 w-8 text-slate-300" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-slate-900 font-bold text-base tracking-tight">No invoices found</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedInvoices.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-primary-50/40 transition-all duration-300 group">
                      <td className="px-4 sm:px-6 py-4">
                        <span className="font-bold text-primary-600 bg-primary-50 px-2 sm:px-2.5 py-1 rounded-lg border border-primary-100 text-[10px]">{invoice.invoiceNumber}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="font-bold text-slate-900 text-xs tracking-tight truncate max-w-[100px] sm:max-w-none">{invoice.clientName}</div>
                        <div className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Verified</div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-slate-500 font-semibold text-[10px]">{invoice.date}</td>
                      <td className="px-4 sm:px-6 py-4 text-right">
                        <div className="font-bold text-slate-900 text-sm tracking-tighter">${invoice.grandTotal.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}</div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <select
                          value={invoice.status}
                          onChange={(e) => handleStatusChange(invoice.id, e.target.value as InvoiceStatus)}
                          className={`text-[8px] font-bold uppercase tracking-widest rounded-lg px-2 sm:px-2.5 py-1.5 border border-slate-200 cursor-pointer outline-none transition-all shadow-sm focus:ring-4 ${
                            invoice.status === 'Paid' ? "bg-green-50 text-green-600 border-green-200 focus:ring-green-500/10" :
                            invoice.status === 'Sent' ? "bg-primary-50 text-primary-600 border-primary-200 focus:ring-primary-500/10" :
                            "bg-amber-50 text-amber-600 border-amber-200 focus:ring-amber-500/10"
                          }`}
                        >
                          <option value="Draft">Draft</option>
                          <option value="Sent">Sent</option>
                          <option value="Paid">Paid</option>
                        </select>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-right">
                        <div className="flex justify-end gap-1 sm:gap-1.5">
                          <Button variant="ghost" size="sm" onClick={() => handleView(invoice)} className="h-7 w-7 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary-600 hover:text-white shadow-sm border border-slate-100 p-0 transition-all">
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(invoice)} className="h-7 w-7 rounded-lg bg-slate-50 text-slate-400 hover:bg-secondary-600 hover:text-white shadow-sm border border-slate-100 p-0 transition-all">
                            <Edit2 className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(invoice.id)} className="h-7 w-7 rounded-lg bg-slate-50 text-slate-400 hover:bg-accent-600 hover:text-white shadow-sm border border-slate-100 p-0 transition-all">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={(size) => { setItemsPerPage(size); setCurrentPage(1); }}
            totalItems={filteredInvoices.length}
          />
        </CardContent>
      </Card>

      <Modal 
        isOpen={isFormOpen} 
        onClose={() => { setIsFormOpen(false); setSelectedInvoice(null); }}
        title={selectedInvoice ? 'Update Invoice' : 'Create Invoice'}
        size="lg"
        hideHeader={true}
      >
        <InvoiceForm
          initialData={selectedInvoice}
          onClose={() => { setIsFormOpen(false); setSelectedInvoice(null); }}
        />
      </Modal>

      <Modal
        isOpen={isPreviewOpen}
        onClose={() => { setIsPreviewOpen(false); setSelectedInvoice(null); }}
        title="Document Preview"
        size="xl"
      >
        {selectedInvoice && (
          <InvoicePreview
            invoice={selectedInvoice}
          />
        )}
      </Modal>

      <ConfirmModal
        isOpen={isDeleteConfirmOpen}
        onClose={() => { setIsDeleteConfirmOpen(false); setInvoiceToDelete(null); }}
        onConfirm={confirmDelete}
        title="Delete Invoice"
        message="Are you sure you want to delete this invoice? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
};
