// GENERATED FILE — DO NOT EDIT.
// Copy of src/lib/clientForm/schema.ts, regenerated with:
//   npm run sync:client-form-schema

// ============================================================================
// Client questionnaires — shared core.
// ----------------------------------------------------------------------------
// The site hosts more than one questionnaire (General Sector, Healthcare
// Practice). Each is a `FormDefinition` in ./forms/, built with `defineForm()`
// below; this file holds the types and the helpers that work on any of them.
//
// THESE FILES ARE THE SINGLE SOURCE OF TRUTH and are shared by two runtimes:
//   1. the browser (renders the form + validates as the client types)
//   2. the `client-form` Supabase Edge Function (re-validates on the server,
//      because anything the browser sends can be forged)
//
// Deno can't import from `src/`, so the function keeps a generated copy of
// this file and ./forms/*.ts. After editing any of them run:
//
//     npm run sync:client-form-schema
//
// Keep them dependency-free, free of browser/Deno-only APIs, and import each
// other with explicit `.ts` extensions so both runtimes resolve them unchanged.
// ============================================================================

/** Every questionnaire the site offers. Stored as `form_type` in the DB. */
export const FORM_TYPES = ["general", "healthcare"] as const;
export type FormType = (typeof FORM_TYPES)[number];

export function isFormType(value: unknown): value is FormType {
  return (
    typeof value === "string" && (FORM_TYPES as readonly string[]).includes(value)
  );
}

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "textarea"
  | "radio"
  /** Multi-select. Stored as a comma-separated string of option values. */
  | "checkboxes"
  | "table";

export interface FieldOption {
  value: string;
  label: string;
}

export interface TableColumn {
  key: string;
  label: string;
  /** Rough column weight used for the grid template. */
  width?: number;
}

export interface FieldDef {
  /** Stable storage key. Never reuse a key for a different question. */
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  /** radio / checkboxes only. Option values must not contain commas. */
  options?: FieldOption[];
  /** text / textarea character ceiling. Enforced on both client and server. */
  maxLength?: number;
  /** Starting height for a textarea; it grows with the content beyond this. */
  rows?: number;
  /** 2 = full width on the desktop two-column grid. Long answers use 2. */
  colSpan?: 1 | 2;
  /** table only. */
  columns?: TableColumn[];
  /** table only — how many blank rows to show on a fresh form. */
  initialRows?: number;
  /**
   * Render only when another field currently holds one of these values. For a
   * checkboxes parent, it is enough for any one listed value to be ticked.
   */
  showWhen?: { key: string; in: Array<string | boolean> };
}

export interface SectionDef {
  /** "A", "B", … */
  letter: string;
  id: string;
  title: string;
  description?: string;
  fields: FieldDef[];
}

export type TableRow = Record<string, string>;
export type FieldValue = string | boolean | TableRow[] | null;
export type FormValues = Record<string, FieldValue>;

/** Everything that differs between one questionnaire and another. */
export interface FormMeta {
  type: FormType;
  /** Full title — page heading, PDF title, emails. */
  title: string;
  /** Short name for links and badges. */
  shortTitle: string;
  /** Public route of the questionnaire. */
  path: string;
  /** One-paragraph intro shown above the gate. */
  intro: string;
  /** Bumped when the meaning of the questions changes; stored per row. */
  schemaVersion: number;
  /** Shown above the form and on the review step. */
  requiredHint: string;
  /** Prefilled with the verified address. */
  emailFieldKey: string;
  /** Names the record in the PDF filename and admin list. */
  subjectFieldKey: string;
  /** "Company", "Practice"… — label for `subjectFieldKey` in exports. */
  subjectLabel: string;
}

export interface FormDefinition extends FormMeta {
  sections: SectionDef[];
  allFields: FieldDef[];
  fieldByKey: Record<string, FieldDef>;
  totalFieldCount: number;
}

// Ceilings applied on both sides. A questionnaire this long needs room, but not
// unbounded room — the request body cap in the Edge Function depends on these.
export const MAX_TEXT_LENGTH = 300;
export const MAX_LONG_TEXT_LENGTH = 5000;
export const MAX_TABLE_ROWS = 40;
export const MAX_CELL_LENGTH = 500;

export const YES_NO: FieldOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

/** Every long-form answer is a resizable, auto-growing textarea. */
export function question(
  key: string,
  label: string,
  extra: Partial<FieldDef> = {},
): FieldDef {
  return {
    key,
    label,
    type: "textarea",
    rows: 4,
    maxLength: MAX_LONG_TEXT_LENGTH,
    colSpan: 2,
    ...extra,
  };
}

export function shortField(
  key: string,
  label: string,
  extra: Partial<FieldDef> = {},
): FieldDef {
  return {
    key,
    label,
    type: "text",
    maxLength: MAX_TEXT_LENGTH,
    colSpan: 1,
    ...extra,
  };
}

export function radioField(
  key: string,
  label: string,
  options: FieldOption[],
  extra: Partial<FieldDef> = {},
): FieldDef {
  return { key, label, type: "radio", options, colSpan: 2, ...extra };
}

export function checkboxField(
  key: string,
  label: string,
  options: FieldOption[],
  extra: Partial<FieldDef> = {},
): FieldDef {
  return { key, label, type: "checkboxes", options, colSpan: 2, ...extra };
}

export function tableField(
  key: string,
  label: string,
  columns: TableColumn[],
  extra: Partial<FieldDef> = {},
): FieldDef {
  return {
    key,
    label,
    type: "table",
    colSpan: 2,
    initialRows: 3,
    columns,
    ...extra,
  };
}

export function defineForm(
  meta: FormMeta,
  sections: SectionDef[],
): FormDefinition {
  const allFields = sections.reduce<FieldDef[]>(
    (acc, section) => acc.concat(section.fields),
    [],
  );
  const fieldByKey: Record<string, FieldDef> = {};
  for (const field of allFields) {
    if (fieldByKey[field.key]) {
      throw new Error(`Duplicate field key "${field.key}" in ${meta.type}`);
    }
    for (const option of field.options || []) {
      if (option.value.includes(",")) {
        throw new Error(`Option value "${option.value}" may not contain a comma`);
      }
    }
    fieldByKey[field.key] = field;
  }
  return {
    ...meta,
    sections,
    allFields,
    fieldByKey,
    totalFieldCount: allFields.length,
  };
}

// --- Value helpers ----------------------------------------------------------

export function isTableRows(value: unknown): value is TableRow[] {
  return Array.isArray(value);
}

/** A table row counts as filled only if at least one cell has content. */
export function rowHasContent(row: TableRow): boolean {
  return Object.values(row || {}).some(
    (cell) => typeof cell === "string" && cell.trim() !== "",
  );
}

/** The ticked option values of a checkboxes answer. */
export function checkedValues(value: FieldValue | undefined): string[] {
  if (typeof value !== "string" || !value) return [];
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export function isBlank(value: FieldValue | undefined): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim() === "";
  if (typeof value === "boolean") return value === false;
  if (isTableRows(value)) return !value.some(rowHasContent);
  return false;
}

/**
 * A field only applies when its `showWhen` dependency is satisfied — and when
 * that dependency is itself visible, so a hidden parent can't drag a hidden
 * child back into the required set.
 */
export function isFieldVisible(
  form: FormDefinition,
  field: FieldDef,
  values: FormValues,
): boolean {
  if (!field.showWhen) return true;
  const parent = form.fieldByKey[field.showWhen.key];
  if (parent && parent.showWhen && !isFieldVisible(form, parent, values)) {
    return false;
  }
  const current = values[field.showWhen.key];
  if (parent?.type === "checkboxes") {
    const ticked = checkedValues(current);
    return field.showWhen.in.some(
      (candidate) => typeof candidate === "string" && ticked.includes(candidate),
    );
  }
  return field.showWhen.in.some((candidate) => candidate === current);
}

export function visibleFields(
  form: FormDefinition,
  values: FormValues,
): FieldDef[] {
  return form.allFields.filter((field) => isFieldVisible(form, field, values));
}

export function emptyRow(field: FieldDef): TableRow {
  const row: TableRow = {};
  for (const column of field.columns || []) row[column.key] = "";
  return row;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

/**
 * Validate one field. Returns an error message, or null when it passes.
 * `forDraft` skips "required" checks — a draft is allowed to be incomplete,
 * but the values it does hold still have to be well-formed.
 */
export function validateField(
  form: FormDefinition,
  field: FieldDef,
  values: FormValues,
  forDraft = false,
): string | null {
  if (!isFieldVisible(form, field, values)) return null;

  const value = values[field.key];

  if (isBlank(value)) {
    if (!forDraft && field.required) return "This answer is required.";
    return null;
  }

  switch (field.type) {
    case "email":
      if (typeof value !== "string" || !EMAIL_RE.test(value.trim())) {
        return "Enter a valid email address.";
      }
      break;
    case "tel":
      if (typeof value !== "string" || value.replace(/\D/g, "").length < 7) {
        return "Enter a valid phone number.";
      }
      break;
    case "radio":
      if (!(field.options || []).some((option) => option.value === value)) {
        return "Choose one of the listed options.";
      }
      break;
    case "checkboxes": {
      const allowed = (field.options || []).map((option) => option.value);
      if (!checkedValues(value).every((v) => allowed.includes(v))) {
        return "Choose from the listed options.";
      }
      break;
    }
    case "table": {
      if (!isTableRows(value)) return "Invalid value.";
      if (value.length > MAX_TABLE_ROWS) {
        return `Please keep this to ${MAX_TABLE_ROWS} rows or fewer.`;
      }
      break;
    }
    case "text":
    case "textarea":
      if (typeof value !== "string") return "Invalid value.";
      if (field.maxLength && value.length > field.maxLength) {
        return `Keep this under ${field.maxLength.toLocaleString()} characters.`;
      }
      break;
  }

  return null;
}

export type FormErrors = Record<string, string>;

export function validateSection(
  form: FormDefinition,
  section: SectionDef,
  values: FormValues,
  forDraft = false,
): FormErrors {
  const errors: FormErrors = {};
  for (const field of section.fields) {
    const error = validateField(form, field, values, forDraft);
    if (error) errors[field.key] = error;
  }
  return errors;
}

export function validateAll(
  form: FormDefinition,
  values: FormValues,
  forDraft = false,
): FormErrors {
  const errors: FormErrors = {};
  for (const field of form.allFields) {
    const error = validateField(form, field, values, forDraft);
    if (error) errors[field.key] = error;
  }
  return errors;
}

export function firstSectionWithError(
  form: FormDefinition,
  errors: FormErrors,
): number {
  return form.sections.findIndex((section) =>
    section.fields.some((field) => errors[field.key]),
  );
}

/**
 * Drop unknown keys and coerce each value to the type its field declares.
 * The server runs this on everything it receives, so a hand-rolled request
 * can't stuff arbitrary JSON into the `data` column.
 */
export function sanitizeValues(form: FormDefinition, input: unknown): FormValues {
  const out: FormValues = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return out;

  for (const [key, raw] of Object.entries(input as Record<string, unknown>)) {
    const field = form.fieldByKey[key];
    if (!field) continue;
    if (raw === null || raw === undefined) continue;

    if (field.type === "table") {
      if (!Array.isArray(raw)) continue;
      const columns = (field.columns || []).map((column) => column.key);
      const rows: TableRow[] = [];
      for (const rawRow of raw.slice(0, MAX_TABLE_ROWS)) {
        if (!rawRow || typeof rawRow !== "object" || Array.isArray(rawRow)) {
          continue;
        }
        const row: TableRow = {};
        for (const column of columns) {
          const cell = (rawRow as Record<string, unknown>)[column];
          row[column] =
            typeof cell === "string" || typeof cell === "number"
              ? String(cell).slice(0, MAX_CELL_LENGTH)
              : "";
        }
        rows.push(row);
      }
      // Trailing blank rows are UI scaffolding, not data.
      while (rows.length && !rowHasContent(rows[rows.length - 1])) rows.pop();
      out[key] = rows;
      continue;
    }

    if (field.type === "checkboxes") {
      if (typeof raw !== "string") continue;
      const allowed = (field.options || []).map((option) => option.value);
      // Keep option order, drop anything not offered, de-duplicate.
      const ticked = checkedValues(raw);
      out[key] = allowed.filter((v) => ticked.includes(v)).join(",");
      continue;
    }

    if (typeof raw !== "string" && typeof raw !== "number") continue;
    const text = String(raw);
    out[key] = field.maxLength ? text.slice(0, field.maxLength) : text;
  }

  return out;
}

/** How many visible questions currently hold an answer. */
export function completionStats(
  form: FormDefinition,
  values: FormValues,
): {
  answered: number;
  total: number;
  percent: number;
} {
  const fields = visibleFields(form, values);
  const answered = fields.filter((field) => !isBlank(values[field.key])).length;
  const total = fields.length || 1;
  return {
    answered,
    total: fields.length,
    percent: Math.round((answered / total) * 100),
  };
}

export function sectionStats(
  form: FormDefinition,
  section: SectionDef,
  values: FormValues,
): { answered: number; total: number } {
  const fields = section.fields.filter((field) =>
    isFieldVisible(form, field, values),
  );
  return {
    answered: fields.filter((field) => !isBlank(values[field.key])).length,
    total: fields.length,
  };
}

/** Human-readable answer, for the review step, the emails and the admin panel. */
export function displayValue(field: FieldDef, value: FieldValue): string {
  if (isBlank(value)) return "—";
  if (field.type === "radio") {
    const match = (field.options || []).find((o) => o.value === value);
    return match ? match.label : String(value);
  }
  if (field.type === "checkboxes") {
    const ticked = checkedValues(value);
    return (
      (field.options || [])
        .filter((option) => ticked.includes(option.value))
        .map((option) => option.label)
        .join(", ") || "—"
    );
  }
  if (field.type === "table" && isTableRows(value)) {
    const columns = field.columns || [];
    return value
      .filter(rowHasContent)
      .map((row) =>
        columns
          .map((column) => `${column.label}: ${row[column.key] || "—"}`)
          .join(" · "),
      )
      .join("\n");
  }
  return String(value);
}

/** The record's display name: the subject field if filled, else the email. */
export function subjectName(
  form: FormDefinition,
  values: FormValues | null | undefined,
  email: string,
): string {
  const subject = values?.[form.subjectFieldKey];
  if (typeof subject === "string" && subject.trim()) return subject.trim();
  return email.split("@")[0];
}
