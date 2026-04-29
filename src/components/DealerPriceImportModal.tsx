import { useState, useRef } from 'react';
import { X, Upload, Plus, Loader2, CheckCircle, FileSpreadsheet, AlertTriangle, Trash2 } from 'lucide-react';
import * as XLSX from 'xlsx';
import { api } from '../api/client';
import ErrorBanner from './ErrorBanner';

interface Props {
  onClose: () => void;
  onSaved: () => void;
}

type Tab = 'import' | 'manual';

const REQUIRED_COLS = ['size', 'design', 'set_total'];
const OPTIONAL_COLS = [
  'category', 'ply_rating',
  'tyre_ex_factory', 'tyre_gst', 'tyre_total',
  'tube_ex_factory', 'tube_gst', 'tube_total',
  'flap_ex_factory', 'flap_gst', 'flap_total',
  'set_ex_factory', 'set_gst',
];

const COLUMN_ALIASES: Record<string, string> = {
  'size':            'size',
  'tyre size':       'size',
  'design':          'design',
  'model':           'design',
  'pattern':         'design',
  'ply':             'ply_rating',
  'ply rating':      'ply_rating',
  'category':        'category',
  'tyre ex':         'tyre_ex_factory',
  'tyre ex-factory': 'tyre_ex_factory',
  'ex factory':      'tyre_ex_factory',
  'tyre gst':        'tyre_gst',
  'tyre total':      'tyre_total',
  'tyre (total)':    'tyre_total',
  'tube ex':         'tube_ex_factory',
  'tube total':      'tube_total',
  'flap ex':         'flap_ex_factory',
  'flap total':      'flap_total',
  'set ex':          'set_ex_factory',
  'set gst':         'set_gst',
  'set total':       'set_total',
  'retail price':    'set_total',
  'price':           'set_total',
  'total':           'set_total',
};

function normalizeHeader(h: string): string {
  const lower = String(h).toLowerCase().trim();
  return COLUMN_ALIASES[lower] || lower.replace(/[^a-z0-9]/g, '_');
}

export default function DealerPriceImportModal({ onClose, onSaved }: Props) {
  const [tab, setTab] = useState<Tab>('import');

  // Header form
  const [name,          setName]          = useState('');
  const [effectiveDate, setEffectiveDate] = useState('');
  const [supplierName,  setSupplierName]  = useState('General Tyre');
  const [notes,         setNotes]         = useState('');

  // Import tab
  const fileRef     = useRef<HTMLInputElement>(null);
  const [rows,      setRows]      = useState<any[]>([]);
  const [headers,   setHeaders]   = useState<string[]>([]);
  const [colMap,    setColMap]    = useState<Record<string, string>>({});
  const [fileError, setFileError] = useState('');

  // Manual tab
  const emptyItem = () => ({ category: '', size: '', design: '', ply_rating: '', tyre_ex_factory: '', tyre_total: '', tube_total: '', set_total: '' });
  const [manualItems, setManualItems] = useState([emptyItem()]);

  // Shared
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState(false);

  // ── File parse ──────────────────────────────────────────────────────────────
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError('');
    setRows([]);
    setHeaders([]);
    setColMap({});

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const wb   = XLSX.read(ev.target?.result, { type: 'binary' });
        const ws   = wb.Sheets[wb.SheetNames[0]];
        const raw  = XLSX.utils.sheet_to_json<any>(ws, { header: 1 });
        if (!raw.length) return setFileError('Sheet is empty');

        const rawHeaders: string[] = raw[0].map((h: any) => String(h || ''));
        const mapped: Record<string, string> = {};
        rawHeaders.forEach((h, i) => {
          const norm = normalizeHeader(h);
          mapped[String(i)] = norm;
        });

        setHeaders(rawHeaders);
        setColMap(mapped);

        const dataRows = raw.slice(1).filter((r: any[]) => r.some(c => c !== '' && c != null));
        setRows(dataRows as any[][]);
      } catch (err: any) {
        setFileError('Could not parse file: ' + err.message);
      }
    };
    reader.readAsBinaryString(file);
  };

  const mappedToItem = (row: any[]) => {
    const item: Record<string, any> = {};
    Object.entries(colMap).forEach(([idx, field]) => {
      const val = row[Number(idx)];
      if (val !== undefined && val !== null && val !== '') item[field] = val;
    });
    return item;
  };

  const previewRows = rows.slice(0, 5);

  // ── Submit ──────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Price list name is required');

    const items: any[] = tab === 'import'
      ? rows.map(r => mappedToItem(r))
      : manualItems.filter(i => i.size.trim() && i.design.trim() && i.set_total);

    if (items.length === 0) return setError('No items to import. Please add price data.');

    setLoading(true);
    setError('');
    try {
      const { id } = await api.dealerPriceLists.create({
        name: name.trim(),
        effective_date: effectiveDate || null,
        supplier_name:  supplierName.trim() || null,
        notes:          notes.trim() || null,
      });

      const { added, errors } = await api.dealerPriceLists.addItems(id, items, false);

      if (errors.length > 0) {
        console.warn('Import errors:', errors);
      }

      setSuccess(true);
      setTimeout(() => { onSaved(); onClose(); }, 900);
    } catch (err: any) {
      setError(err.message || 'Failed to save price list');
      setLoading(false);
    }
  };

  // ── Manual item helpers ─────────────────────────────────────────────────────
  const setManualItem = (i: number, field: string, val: string) => {
    setManualItems(items => items.map((item, idx) => idx === i ? { ...item, [field]: val } : item));
  };
  const addManualRow    = () => setManualItems(items => [...items, emptyItem()]);
  const removeManualRow = (i: number) => setManualItems(items => items.filter((_, idx) => idx !== i));

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center sm:p-4"
      onClick={e => { if (e.target === e.currentTarget && !loading) onClose(); }}
    >
      <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full sm:max-w-3xl max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
              <FileSpreadsheet size={15} className="text-teal-600" />
            </div>
            <h2 className="text-base font-bold text-slate-900">New Dealer Price List</h2>
          </div>
          <button onClick={onClose} disabled={loading} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="overflow-y-auto flex-1 px-5 py-4 space-y-4">
            <ErrorBanner error={error} />

            {/* Price list metadata */}
            <fieldset>
              <legend className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Price List Details</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. General Tyre Price List — May 2026"
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Supplier / Brand</label>
                  <input
                    value={supplierName}
                    onChange={e => setSupplierName(e.target.value)}
                    placeholder="e.g. General Tyre"
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Effective Date</label>
                  <input
                    type="date"
                    value={effectiveDate}
                    onChange={e => setEffectiveDate(e.target.value)}
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Notes</label>
                  <input
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Optional notes about this price list…"
                    className="w-full text-sm border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  />
                </div>
              </div>
            </fieldset>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-slate-100 rounded-xl">
              {(['import', 'manual'] as Tab[]).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-all ${
                    tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {t === 'import' ? 'Import from File (Excel/CSV)' : 'Manual Entry'}
                </button>
              ))}
            </div>

            {/* ── Import tab ── */}
            {tab === 'import' && (
              <div className="space-y-3">
                <div
                  className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-teal-400 hover:bg-teal-50/30 transition-colors"
                  onClick={() => fileRef.current?.click()}
                >
                  <Upload size={20} className="mx-auto text-slate-400 mb-2" />
                  <p className="text-sm font-semibold text-slate-700">Click to upload Excel or CSV</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Required columns: <span className="font-mono">size</span>, <span className="font-mono">design</span>, <span className="font-mono">set_total</span>
                  </p>
                  <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleFile} />
                </div>

                {fileError && (
                  <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 rounded-xl p-2.5">
                    <AlertTriangle size={13} /> {fileError}
                  </div>
                )}

                {rows.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-semibold text-slate-700">{rows.length} rows detected — preview (first 5):</p>
                    </div>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-xs">
                        <thead className="bg-slate-50">
                          <tr>
                            {headers.map((h, i) => (
                              <th key={i} className="text-left px-3 py-2 font-semibold text-slate-500 whitespace-nowrap">
                                <div>{h}</div>
                                <div className="text-[10px] font-normal text-teal-600 font-mono">{colMap[String(i)] || '—'}</div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {previewRows.map((row, ri) => (
                            <tr key={ri} className="hover:bg-slate-50">
                              {row.map((cell: any, ci: number) => (
                                <td key={ci} className="px-3 py-1.5 text-slate-700 whitespace-nowrap max-w-32 truncate">
                                  {String(cell ?? '')}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Mapped columns: {Object.values(colMap).filter(v => REQUIRED_COLS.includes(v)).join(', ') || 'None of the required columns found — check your headers'}
                    </p>
                  </div>
                )}

                {/* Column mapping help */}
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-xs font-semibold text-slate-600 mb-1.5">Expected column headers (case-insensitive):</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                    {[
                      ['size', 'required'],
                      ['design', 'required'],
                      ['set_total', 'required — retail price'],
                      ['category', 'optional'],
                      ['ply_rating', 'optional'],
                      ['tyre_ex_factory', 'optional — cost'],
                      ['tyre_gst', 'optional'],
                      ['tyre_total', 'optional'],
                      ['tube_total', 'optional'],
                      ['flap_total', 'optional'],
                      ['set_gst', 'optional'],
                    ].map(([col, hint]) => (
                      <div key={col} className="text-[10px]">
                        <span className="font-mono text-teal-700">{col}</span>
                        <span className="text-slate-400 ml-1">({hint})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Manual tab ── */}
            {tab === 'manual' && (
              <div className="space-y-2">
                <p className="text-xs text-slate-500">Enter each price list item manually. At minimum, fill in Size, Design, and Set Total (retail price).</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-50 border border-slate-200 rounded-xl">
                      <tr>
                        {['Category', 'Size *', 'Design *', 'PLY', 'Ex-Factory', 'Tyre Total', 'Tube Total', 'Set Total *', ''].map(h => (
                          <th key={h} className="text-left px-2 py-2 text-slate-500 font-semibold text-[10px] uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {manualItems.map((item, i) => (
                        <tr key={i} className="border-b border-slate-100">
                          <td className="px-1 py-1">
                            <input value={item.category} onChange={e => setManualItem(i, 'category', e.target.value)}
                              placeholder="e.g. Passenger" className="w-24 text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.size} onChange={e => setManualItem(i, 'size', e.target.value)}
                              placeholder="185/65 R-15" className="w-28 font-mono text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.design} onChange={e => setManualItem(i, 'design', e.target.value)}
                              placeholder="BG Falcon" className="w-28 text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.ply_rating} onChange={e => setManualItem(i, 'ply_rating', e.target.value)}
                              placeholder="4" type="number" min={0}
                              className="w-14 text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50 text-center" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.tyre_ex_factory} onChange={e => setManualItem(i, 'tyre_ex_factory', e.target.value)}
                              placeholder="0.00" type="number" min={0} step="0.01"
                              className="w-24 text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.tyre_total} onChange={e => setManualItem(i, 'tyre_total', e.target.value)}
                              placeholder="0.00" type="number" min={0} step="0.01"
                              className="w-24 text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.tube_total} onChange={e => setManualItem(i, 'tube_total', e.target.value)}
                              placeholder="0.00" type="number" min={0} step="0.01"
                              className="w-24 text-xs border border-slate-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50" />
                          </td>
                          <td className="px-1 py-1">
                            <input value={item.set_total} onChange={e => setManualItem(i, 'set_total', e.target.value)}
                              placeholder="0.00" type="number" min={0} step="0.01"
                              className="w-24 text-xs border border-teal-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-teal-50 font-semibold" />
                          </td>
                          <td className="px-1 py-1">
                            {manualItems.length > 1 && (
                              <button type="button" onClick={() => removeManualRow(i)}
                                className="p-1 text-slate-300 hover:text-red-500 transition-colors">
                                <Trash2 size={12} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  type="button"
                  onClick={addManualRow}
                  className="flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-800 transition-colors mt-1"
                >
                  <Plus size={12} /> Add Row
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 px-5 py-4 border-t border-slate-100 flex-shrink-0">
            <button
              type="button" onClick={onClose} disabled={loading}
              className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit" disabled={loading || success}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 rounded-xl hover:bg-teal-700 transition-colors disabled:opacity-60 min-w-36 justify-center"
            >
              {loading  ? <><Loader2 size={15} className="animate-spin" /> Saving…</>
              : success ? <><CheckCircle size={15} /> Saved!</>
              : <><Plus size={15} /> Create Price List</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
