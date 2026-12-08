// Copies the questionnaire definitions into the `client-form` Edge Function.
// Deno can't import from src/, so the function keeps generated copies.
//   npm run sync:client-form-schema
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SRC = "src/lib/clientForm";
const OUT = "supabase/functions/client-form";
const FILES = [
  "schema.ts",
  "forms/index.ts",
  "forms/general.ts",
  "forms/healthcare.ts",
];

for (const file of FILES) {
  const target = join(OUT, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(
    target,
    `// GENERATED FILE — DO NOT EDIT.\n// Copy of ${SRC}/${file}, regenerated with:\n//   npm run sync:client-form-schema\n\n` +
      readFileSync(join(SRC, file), "utf8"),
  );
  console.log(`Synced ${target}`);
}
