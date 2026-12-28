/**
 * Workspace slug normalization.
 *
 * Mirrors Django's ``django.utils.text.slugify(value, allow_unicode=False)``
 * (Django 5.0.6, backend/workspaces/models.py:15) so the frontend availability
 * check evaluates the exact same normalized identifier the backend persists:
 *
 *   1. NFKD Unicode normalization; non-ASCII code points are dropped.
 *   2. Lowercase.
 *   3. Remove every character except ASCII word characters, whitespace and hyphens.
 *   4. Strip leading/trailing whitespace.
 *   5. Collapse runs of whitespace/hyphens into a single hyphen.
 *
 * Example: "Test 1" -> "test-1"; "Café__Bón!!" -> "caf-bon".
 */
export function normalizeWorkspaceSlug(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // combining marks introduced by NFKD
    .replace(/[^\x00-\x7F]/g, "") // drop remaining non-ASCII (matches "ascii ignore")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // keep [A-Za-z0-9_], whitespace, hyphen
    .trim() // strip whitespace (Django .strip())
    .replace(/[-\s]+/g, "-") // collapse whitespace/hyphen runs
}

/** A name can produce a workspace slug only if it normalizes to a non-empty string. */
export function workspaceSlugIsValid(value: string): boolean {
  return normalizeWorkspaceSlug(value).length > 0
}
