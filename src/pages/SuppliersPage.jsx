import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSuppliers, fetchProvinces, fetchCities,
  addSupplier, updateSupplier, deleteSupplier,
  importSuppliers, exportSuppliers,
} from "../store/supplierSlice";
import SupplierTable from "../components/SupplierTable";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select } from "../components/ui/select";
import { Plus, Search as SearchIcon, Trash2, Pencil, Download } from "lucide-react";

export default function SuppliersPage() {
  const dispatch = useDispatch();
  const { suppliers, provinces, cities, status } = useSelector((s) => s.supplier);

  // filter
  const [supplierCode, setSupplierCode] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");

  // selection
  const [selected, setSelected] = useState(() => new Set());

  // inline state
  const [inlineMode, setInlineMode] = useState(null);
  const [draft, setDraft] = useState(null);

  // upload
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);

  // search
  const [hasSearched, setHasSearched] = useState(false);

  // master data
  useEffect(() => { dispatch(fetchProvinces()); }, [dispatch]);

  // filter waterfall
  useEffect(() => { setCity(""); dispatch(fetchCities(province)); }, [dispatch, province]);

  // fetch cities when editing/adding province changes
  useEffect(() => {
    if (draft?.province) dispatch(fetchCities(draft.province));
  }, [dispatch, draft?.province]);

  // actions
  const onSearch = (e) => { e?.preventDefault(); setHasSearched(true); dispatch(fetchSuppliers(supplierCode || undefined)); setSelected(new Set()); };
  const onClear = () => { setSupplierCode(""); setProvince(""); setCity(""); setSelected(new Set()); setFile(null); fileRef.current && (fileRef.current.value = ""); setHasSearched(false); setInlineMode(null); setDraft(null); };

  const onUpload = async () => {
    if (!file) return;
    await dispatch(importSuppliers(file)).unwrap();
    dispatch(fetchSuppliers(supplierCode || undefined));
    setFile(null); if (fileRef.current) fileRef.current.value = "";
  };

  // inline handlers
  const startAdd = () => {
    setHasSearched(true);
    setInlineMode("add");
    setDraft({ supplierCode: "", supplierName: "", address: "", province: "", city: "", pic: "" });
  };

  const startEdit = () => {
    if (selected.size !== 1) return;
    const code = [...selected][0];
    const row = rows.find((r) => r.supplierCode === code);
    if (!row) return;
    setInlineMode("edit");
    setDraft({ ...row });
  };

  const cancelInline = () => { setInlineMode(null); setDraft(null); };

  const saveInline = async () => {
    const req = draft || {};
    const reqd = ["supplierCode", "supplierName", "address", "province", "city", "pic"];
    for (const k of reqd) { if (!req[k] || !String(req[k]).trim()) { alert("Please fill all data!"); return; } }

    try {
      if (inlineMode === "add") {
        await dispatch(addSupplier(req)).unwrap();
        alert("Data Successfully Saved");
      } else {
        await dispatch(updateSupplier({ supplierCode: req.supplierCode, supplier: req })).unwrap();
        alert("Data Successfully Updated");
      }
      cancelInline();
      dispatch(fetchSuppliers(supplierCode || undefined));
    } catch (err) {
      alert(err?.response?.data?.message || err.message || "Failed");
    }
  };

  const onDeleteBulk = async () => {
    if (selected.size === 0) return;
    if (!confirm("Are you sure want to delete this data?")) return;
    for (const code of selected) { await dispatch(deleteSupplier(code)).unwrap(); }
    setSelected(new Set());
    dispatch(fetchSuppliers(supplierCode || undefined));
  };


  const onExportFile = async () => {
    const blob = await dispatch(exportSuppliers()).unwrap();
    const url = URL.createObjectURL(new Blob([blob], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }));
    const a = document.createElement("a");
    a.href = url; a.download = "suppliers.xlsx";
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  // client-side filter province/city for rows
  const rows = useMemo(() => {
    return (suppliers || []).filter((s) => {
      const okProv = !province || (s.province || "").toLowerCase() === province.toLowerCase();
      const okCity = !city || (s.city || "").toLowerCase() === city.toLowerCase();
      return okProv && okCity;
    });
  }, [suppliers, province, city]);

  // selection helpers
  const toggleRow = (code, checked) => {
    setSelected((prev) => {
      const n = new Set(prev);
      if (checked) n.add(code); else n.delete(code);
      return n;
    });
  };
  const toggleAll = (checked) =>
    setSelected(checked ? new Set(rows.map((r) => r.supplierCode)) : new Set());

  const maroon = "bg-[#7A1C1C] hover:bg-[#6b1717] text-white";
  const loading = status === "loading";
  const canEdit = selected.size === 1;
  const canDelete = selected.size >= 1;

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <main className="mx-auto max-w-7xl px-6 py-8 space-y-6">
        <form onSubmit={onSearch} className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm text-slate-700 mb-1">Supplier Code</label>
                <Input value={supplierCode} onChange={(e) => setSupplierCode(e.target.value)} placeholder="Enter Supplier Code" />
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-1">Province</label>
                <Select value={province} onChange={(e) => setProvince(e.target.value)}>
                  <option value="">Enter Province</option>
                  {(provinces || []).map((p) => <option key={p} value={p}>{p}</option>)}
                </Select>
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-1">City</label>
                <Select value={city} onChange={(e) => setCity(e.target.value)} disabled={!province}>
                  <option value="">{province ? "Enter City" : "Select province first"}</option>
                  {(cities || []).map((c) => <option key={c} value={c}>{c}</option>)}
                </Select>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 flex items-end justify-end gap-3">
            <Button type="submit" className={`${maroon} h-10 w-28`}>
              <SearchIcon size={14} className="mr-2" /> Search
            </Button>
            <Button type="button" onClick={onClear} className={`${maroon} h-10 w-28`}>
              <Download size={14} className="mr-2 rotate-180" /> Clear
            </Button>
          </div>

          <div className="col-span-12 md:col-span-8 flex items-center gap-3">
            <label className="text-sm text-slate-700 w-28">Choose File</label>
            <div
              className="relative h-10 w-full max-w-md"
              onClick={() => fileRef.current?.click()}
              role="button" tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && fileRef.current?.click()}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".xlsx,.xls"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"           
              />
              <div className="h-full rounded-xl border border-slate-300 bg-white px-3 text-sm flex items-center justify-between">
                <span className={`truncate ${file ? "text-slate-900" : "text-slate-400"}`}>{file ? file.name : "Choose File"}</span>
                <span className="shrink-0 rounded-lg px-3 py-1 text-xs bg-[#7A1C1C] text-white">Browse</span>
              </div>
            </div>
            <Button type="button" onClick={onUpload} disabled={!file} className={`${maroon} h-10 w-28 disabled:opacity-50`}>
              <Download size={14} className="mr-2 -rotate-90" /> Upload
            </Button>
          </div>

          <div className="col-span-12 md:col-span-4 flex items-center justify-end gap-3">
            <Button type="button" onClick={startAdd} className={`${maroon} h-10 w-28`}>
              <Plus size={14} className="mr-2" /> Add
            </Button>
            <Button type="button" onClick={startEdit} disabled={!canEdit} className={`${maroon} h-10 w-28 disabled:opacity-50`}>
              <Pencil size={14} className="mr-2" /> Edit
            </Button>
            <Button type="button" onClick={onDeleteBulk} disabled={!canDelete} className={`${maroon} h-10 w-28 disabled:opacity-50`}>
              <Trash2 size={14} className="mr-2" /> Delete
            </Button>
          </div>
        </form>

        {(inlineMode || (hasSearched && rows.length > 0)) && (
          <>
            <SupplierTable
              data={rows}
              loading={loading}
              selectedCodes={selected}
              onToggleRow={(code, c) => toggleRow(code, c)}
              onToggleAll={(c) => toggleAll(c)}
              inlineMode={inlineMode}
              draft={draft}
              onDraftChange={setDraft}
              provinces={provinces}
              cities={cities}
              onSaveInline={saveInline}
              onCancelInline={cancelInline}
            />
            {hasSearched && rows.length > 0 && (
              <div className="flex justify-center pt-2">
                <Button onClick={onExportFile} className={`${maroon} h-10 w-36`}>
                  <Download size={14} className="mr-2" /> Download
                </Button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
