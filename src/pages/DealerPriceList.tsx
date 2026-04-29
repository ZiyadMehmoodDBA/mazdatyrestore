import { useState } from 'react';
import {
  Tag, Plus, RefreshCw, CheckCircle, Upload,
  ChevronDown, ChevronUp, Zap, Trash2, Star, Search,
  FileSpreadsheet, AlertCircle,
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency } from '../lib/utils';
import { useFetch } from '../lib/useFetch';
import { useAsyncAction } from '../lib/useAsyncAction';
import EmptyState from '../components/EmptyState';
import ErrorBanner from '../components/ErrorBanner';
import ConfirmDialog from '../components/ConfirmDialog';
import DealerPriceImportModal from '../components/DealerPriceImportModal';

export default function DealerPriceList() {
  const { data: lists, loading, refreshing, error, refresh } = useFetch<any[]>(api.dealerPriceLists.list, []);
  const applyAction   = useAsyncAction();
  const activateAction = useAsyncAction();
  const deleteAction  = useAsyncAction();

  const [expandedId,     setExpandedId]     = useState<number | null>(null);
  const [expandedItems,  setExpandedItems]  = useState<any[]>([]);
  const [expandLoading,  setExpandLoading]  = useState(false);
  const [itemSearch,     setItemSearch]     = useState('');
  const [itemCategory,   setItemCategory]   = useState('all');
  const [showImport,     setShowImport]     = useState(false);
  const [applyResult,    setApplyResult]    = useState<{ message: string; updated: number; skipped: number } | null>(null);
  const [confirmDelete,  setConfirmDelete]  = useState<any>(null);
  const [confirmApply,   setConfirmApply]   = useState<any>(null);

  const handleExpand = async (list: any) => {
    if (expandedId === list.id) {
      setExpandedId(null);
      setExpandedItems([]);
      setItemSearch('');
      setItemCategory('all');
      return;
    }
    setExpandLoading(true);
    setExpandedId(list.id);
    setItemSearch('');
    setItemCategory('all');
    try {
      const full = await api.dealerPriceLists.get(list.id);
      setExpandedItems(full.items || []);
    } catch {
      setExpandedItems([]);
    } finally {
      setExpandLoading(false);
    }
  };

  const handleActivate = (list: any) => {
    activateAction.execute(
      () => api.dealerPriceLists.activate(list.id),
      refresh,
    );
  };

  const handleApply = async (list: any) => {
    setConfirmApply(null);
    setApplyResult(null);
    const result = await applyAction.execute<{ message: string; updated: number; skipped: number }>(
      () => api.dealerPriceLists.applyToInventory(list.id) as Promise<{ message: string; updated: number; skipped: number }>,
    );
    if (result) setApplyResult(result);
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    const list = confirmDelete;
    setConfirmDelete(null);
    deleteAction.execute(
      () => api.dealerPriceLists.delete(list.id),
      refresh,
    );
  };

  const categories = expandedItems.length
    ? ['all', ...Array.from(new Set(expandedItems.map((i: any) => i.category).filter(Boolean)))]
    : [];

  const filteredItems = expandedItems.filter((item: any) => {
    const q = itemSearch.toLowerCase();
    const matchSearch = !q ||
      (item.size || '').toLowerCase().includes(q) ||
      (item.design || '').toLowerCase().includes(q);
    const matchCat = itemCategory === 'all' || item.category === itemCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="p-4 sm:p-6 space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
            <Tag size={15} className="text-teal-600" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Dealer Price Lists</h2>
            <p className="text-xs text-slate-400">Supplier price lists auto-populate inventory costs & sale prices</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={refresh}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={() => setShowImport(true)}
            className="flex items-center gap-1.5 bg-teal-600 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            <Plus size={13} />
            New Price List
          </button>
        </div>
      </div>

      <ErrorBanner error={error || applyAction.error || activateAction.error || deleteAction.error} />

      {/* Apply result banner */}
      {applyResult && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2.5">
          <CheckCircle size={15} className="text-emerald-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-emerald-800">{applyResult.message}</p>
            <p className="text-xs text-emerald-600 mt-0.5">
              {applyResult.updated} updated · {applyResult.skipped} skipped (no size/design match)
            </p>
          </div>
          <button onClick={() => setApplyResult(null)} className="text-emerald-400 hover:text-emerald-600 text-lg leading-none">&times;</button>
        </div>
      )}

      {/* How it works callout */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-start gap-2.5">
        <AlertCircle size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-blue-700 leading-relaxed">
          The <strong>active</strong> price list auto-fills <strong>Cost Price</strong> (Ex-Factory) and <strong>Sale Price</strong> (Set Total incl. GST) when you add a tyre to inventory.
          Use <strong>Apply to Inventory</strong> to bulk-update existing tyre prices.
        </p>
      </div>

      {/* Price list cards */}
      {loading && (
        <div className="space-y-3">
          {[1, 2].map(i => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 p-4 animate-pulse h-24" />
          ))}
        </div>
      )}

      {!loading && lists.length === 0 && (
        <EmptyState
          icon={Tag}
          message="No price lists yet. Click 'New Price List' to import or create one."
        />
      )}

      {!loading && lists.map((list: any) => {
        const isExpanded = expandedId === list.id;
        return (
          <div key={list.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Card header */}
            <div className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${list.is_active ? 'bg-teal-500' : 'bg-slate-100'}`}>
                    <Tag size={15} className={list.is_active ? 'text-white' : 'text-slate-400'} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-bold text-slate-900 leading-tight">{list.name}</h3>
                      {list.is_active && (
                        <span className="flex items-center gap-1 text-[10px] font-bold bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full">
                          <Star size={9} className="fill-teal-600 text-teal-600" /> ACTIVE
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      {list.supplier_name && (
                        <span className="text-xs text-slate-500">{list.supplier_name}</span>
                      )}
                      {list.effective_date && (
                        <span className="text-xs text-slate-400">
                          Effective: {new Date(list.effective_date).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      )}
                      <span className="text-xs text-slate-400">{list.item_count} items</span>
                    </div>
                    {list.notes && (
                      <p className="text-xs text-slate-400 mt-1 italic leading-snug line-clamp-1">{list.notes}</p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {!list.is_active && (
                    <button
                      onClick={() => handleActivate(list)}
                      disabled={activateAction.loading}
                      title="Set as Active"
                      className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 transition-colors border border-teal-200 disabled:opacity-50"
                    >
                      <Star size={11} />
                      <span className="hidden sm:inline">Set Active</span>
                    </button>
                  )}
                  <button
                    onClick={() => setConfirmApply(list)}
                    disabled={applyAction.loading}
                    title="Apply prices to inventory"
                    className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 bg-amber-50 text-amber-700 rounded-lg hover:bg-amber-100 transition-colors border border-amber-200 disabled:opacity-50"
                  >
                    <Zap size={11} />
                    <span className="hidden sm:inline">Apply to Inventory</span>
                  </button>
                  {!list.is_active && (
                    <button
                      onClick={() => setConfirmDelete(list)}
                      title="Delete"
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                  <button
                    onClick={() => handleExpand(list)}
                    title={isExpanded ? 'Collapse' : 'View items'}
                    className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Expanded items panel */}
            {isExpanded && (
              <div className="border-t border-slate-100">
                {expandLoading ? (
                  <div className="flex items-center justify-center py-10">
                    <RefreshCw size={18} className="animate-spin text-teal-500" />
                  </div>
                ) : (
                  <>
                    {/* Items toolbar */}
                    <div className="flex flex-col sm:flex-row gap-2 p-3 sm:p-4 border-b border-slate-50">
                      <div className="relative flex-1">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          value={itemSearch}
                          onChange={e => setItemSearch(e.target.value)}
                          placeholder="Search size or design…"
                          className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                      {categories.length > 1 && (
                        <select
                          value={itemCategory}
                          onChange={e => setItemCategory(e.target.value)}
                          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        >
                          {categories.map(c => (
                            <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>
                          ))}
                        </select>
                      )}
                      <span className="text-xs text-slate-400 self-center whitespace-nowrap">
                        {filteredItems.length} of {expandedItems.length}
                      </span>
                    </div>

                    {/* Items table */}
                    <div className="overflow-x-auto max-h-96 overflow-y-auto">
                      <table className="w-full text-xs">
                        <thead className="sticky top-0 bg-slate-50 z-10">
                          <tr>
                            {['Category', 'Size', 'Design', 'PLY', 'Tyre (Ex-Factory)', 'Tyre (Total)', 'Tube Total', 'Set Total (Retail)'].map(h => (
                              <th key={h} className="text-left text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-3 py-2 whitespace-nowrap">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {filteredItems.map((item: any) => (
                            <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                              <td className="px-3 py-2 text-slate-500 whitespace-nowrap">{item.category || '—'}</td>
                              <td className="px-3 py-2 font-mono font-semibold text-slate-800 whitespace-nowrap">{item.size}</td>
                              <td className="px-3 py-2 text-slate-700 whitespace-nowrap">{item.design}</td>
                              <td className="px-3 py-2 text-center text-slate-500">{item.ply_rating || '—'}</td>
                              <td className="px-3 py-2 text-slate-600 whitespace-nowrap">
                                {item.tyre_ex_factory ? formatCurrency(Number(item.tyre_ex_factory)) : '—'}
                              </td>
                              <td className="px-3 py-2 text-slate-600 whitespace-nowrap">
                                {item.tyre_total ? formatCurrency(Number(item.tyre_total)) : '—'}
                              </td>
                              <td className="px-3 py-2 text-slate-500 whitespace-nowrap">
                                {item.tube_total ? formatCurrency(Number(item.tube_total)) : '—'}
                              </td>
                              <td className="px-3 py-2 font-bold text-teal-700 whitespace-nowrap">
                                {formatCurrency(Number(item.set_total))}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {filteredItems.length === 0 && (
                        <p className="text-xs text-slate-400 text-center py-8">No items match your search.</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Import / New modal */}
      {showImport && (
        <DealerPriceImportModal
          onClose={() => setShowImport(false)}
          onSaved={refresh}
        />
      )}

      {/* Apply confirm */}
      {confirmApply && (
        <ConfirmDialog
          title="Apply Prices to Inventory"
          message={`This will update cost_price and sale_price for all matching tires in your inventory using "${confirmApply.name}". Prices will be matched by size and design. Continue?`}
          confirmLabel="Apply Prices"
          variant="primary"
          loading={applyAction.loading}
          onConfirm={() => handleApply(confirmApply)}
          onCancel={() => setConfirmApply(null)}
        />
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <ConfirmDialog
          title="Delete Price List"
          message={`Delete "${confirmDelete.name}" and all its ${confirmDelete.item_count} price entries? This cannot be undone.`}
          confirmLabel="Delete"
          variant="danger"
          loading={deleteAction.loading}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(null)}
        />
      )}
    </div>
  );
}
