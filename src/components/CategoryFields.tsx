import { Label } from "@/components/ui/label";
import { CATEGORY_FIELDS, type ArtCategories } from "@/lib/art-categories";

const sel = "h-10 w-full border border-input bg-background px-3 text-sm";

/** Category pickers used by every artwork form so collectors can search by them. */
export function CategoryFields({ value, onChange }: { value: ArtCategories; onChange: (patch: Partial<ArtCategories>) => void }) {
  return (
    <>
      {CATEGORY_FIELDS.map((f) => (
        <div key={f.key} className="space-y-2">
          <Label>{f.label}</Label>
          <select required className={sel} value={value[f.key]} onChange={(e) => onChange({ [f.key]: e.target.value })}>
            <option value="">Select…</option>
            {f.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      ))}
    </>
  );
}

/** Filter dropdowns for galleries; empty value means "any". */
export function CategoryFilters({ value, onChange }: { value: Partial<ArtCategories>; onChange: (patch: Partial<ArtCategories>) => void }) {
  return (
    <>
      {CATEGORY_FIELDS.map((f) => (
        <select key={f.key} aria-label={f.label} className="h-10 border border-border bg-background px-3 text-sm" value={value[f.key] ?? ""} onChange={(e) => onChange({ [f.key]: e.target.value })}>
          <option value="">Any {f.label.toLowerCase()}</option>
          {f.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ))}
    </>
  );
}
