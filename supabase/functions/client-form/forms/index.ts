// GENERATED FILE — DO NOT EDIT.
// Copy of src/lib/clientForm/forms/index.ts, regenerated with:
//   npm run sync:client-form-schema

// Registry of every questionnaire the site offers. Shared with the Edge
// Function — see the header of ../schema.ts.

import type { FormDefinition, FormType } from "../schema.ts";
import { GENERAL_FORM } from "./general.ts";
import { HEALTHCARE_FORM } from "./healthcare.ts";

export const FORMS: Record<FormType, FormDefinition> = {
  general: GENERAL_FORM,
  healthcare: HEALTHCARE_FORM,
};

/**
 * Rows written before questionnaires had a type carry no `form_type`; they
 * are all General Sector, so anything unrecognised falls back to that.
 */
export function getForm(type: unknown): FormDefinition {
  return FORMS[type as FormType] ?? GENERAL_FORM;
}

export { GENERAL_FORM, HEALTHCARE_FORM };
