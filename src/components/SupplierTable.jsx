import React from "react";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { Button } from "./ui/button";

export default function SupplierTable({
  data = [],
  loading = false,
  selectedCodes = new Set(),
  onToggleRow = () => {},
  onToggleAll = () => {},
  inlineMode = null,  
  draft = null,
  onDraftChange = () => {},
  provinces = [],
  cities = [],
  onSaveInline = () => {},
  onCancelInline = () => {},
}) {
  if (loading) return <div className="p-6 text-sm">Loading…</div>;

  const allSelected = data.length > 0 && selectedCodes.size === data.length;
  const isAdd = inlineMode === "add";
  const isEdit = inlineMode === "edit";
  const editingKey = isEdit && draft ? draft.supplierCode : null;

  const renderAddRow = () => {
    if (!isAdd || !draft) return null;
    return (
      <tr className="bg-amber-50">
        <td className="px-3 py-2" />
        <td className="px-3 py-2">
          <Input
            value={draft.supplierCode || ""}
            onChange={(e) => onDraftChange({ ...draft, supplierCode: e.target.value })}
          />
        </td>
        <td className="px-3 py-2">
          <Input
            value={draft.supplierName || ""}
            onChange={(e) => onDraftChange({ ...draft, supplierName: e.target.value })}
          />
        </td>
        <td className="px-3 py-2">
          <Input
            value={draft.address || ""}
            onChange={(e) => onDraftChange({ ...draft, address: e.target.value })}
          />
        </td>
        <td className="px-3 py-2">
          <Select
            value={draft.province || ""}
            onChange={(e) => onDraftChange({ ...draft, province: e.target.value, city: "" })}
          >
            <option value="">-- Select --</option>
            {provinces.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </Select>
        </td>
        <td className="px-3 py-2">
          <Select
            value={draft.city || ""}
            disabled={!draft.province}
            onChange={(e) => onDraftChange({ ...draft, city: e.target.value })}
          >
            <option value="">-- Select --</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Select>
        </td>
        <td className="px-3 py-2">
          <Input
            value={draft.pic || ""}
            onChange={(e) => onDraftChange({ ...draft, pic: e.target.value })}
          />
        </td>
        <td className="px-3 py-2 whitespace-nowrap">
          <div className="flex gap-2">
            <Button onClick={onSaveInline} className="h-9 px-3">Save</Button>
            <Button onClick={onCancelInline} className="h-9 px-3">Cancel</Button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="overflow-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 sticky top-0 z-10">
          <tr className="text-left text-slate-600">
            <th className="w-10 px-3 py-3">
              {data.length > 0 && (
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => onToggleAll(e.target.checked)}
                />
              )}
            </th>
            {["Supplier Code","Supplier Name","Address","Province","City","PIC"].map((h) => (
              <th key={h} className="px-3 py-3 font-semibold whitespace-nowrap">{h}</th>
            ))}
            <th className="px-3 py-3 font-semibold whitespace-nowrap">Actions</th>
          </tr>
        </thead>

        <tbody>
          {/* Inline ADD row di paling atas */}
          {renderAddRow()}

          {/* Data rows */}
          {data.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-3 py-6 text-slate-500">No data</td>
            </tr>
          ) : (
            data.map((s) => {
              const rowEditing = isEdit && editingKey === s.supplierCode;
              return (
                <tr
                  key={s.supplierCode}
                  className={`${rowEditing ? "bg-amber-50" : "odd:bg-white even:bg-slate-50"} hover:bg-slate-100`}
                >
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={selectedCodes.has(s.supplierCode)}
                      onChange={(e) => onToggleRow(s.supplierCode, e.target.checked)}
                    />
                  </td>

                  {/* Supplier Code */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? <Input value={draft.supplierCode} disabled /> : s.supplierCode}
                  </td>

                  {/* Supplier Name */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? (
                      <Input
                        value={draft.supplierName || ""}
                        onChange={(e) => onDraftChange({ ...draft, supplierName: e.target.value })}
                      />
                    ) : (
                      s.supplierName || ""
                    )}
                  </td>

                  {/* Address */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? (
                      <Input
                        value={draft.address || ""}
                        onChange={(e) => onDraftChange({ ...draft, address: e.target.value })}
                      />
                    ) : (
                      s.address || ""
                    )}
                  </td>

                  {/* Province */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? (
                      <Select
                        value={draft.province || ""}
                        onChange={(e) => onDraftChange({ ...draft, province: e.target.value, city: "" })}
                      >
                        <option value="">-- Select --</option>
                        {provinces.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </Select>
                    ) : (
                      s.province || ""
                    )}
                  </td>

                  {/* City */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? (
                      <Select
                        value={draft.city || ""}
                        disabled={!draft.province}
                        onChange={(e) => onDraftChange({ ...draft, city: e.target.value })}
                      >
                        <option value="">-- Select --</option>
                        {cities.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </Select>
                    ) : (
                      s.city || ""
                    )}
                  </td>

                  {/* PIC */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? (
                      <Input
                        value={draft.pic || ""}
                        onChange={(e) => onDraftChange({ ...draft, pic: e.target.value })}
                      />
                    ) : (
                      s.pic || ""
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-3 py-2 whitespace-nowrap">
                    {rowEditing ? (
                      <div className="flex gap-2">
                        <Button onClick={onSaveInline} className="h-9 px-3">Save</Button>
                        <Button onClick={onCancelInline} className="h-9 px-3">Cancel</Button>
                      </div>
                    ) : (
                      <span className="text-xs text-transparent select-none">.</span>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
