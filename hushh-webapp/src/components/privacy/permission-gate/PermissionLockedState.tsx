import { PermissionRule } from "./permissionRules";

interface Props {
  rule: PermissionRule;
  status?: "loading" | "granted" | "denied" | "error";
}

export default function PermissionLockedState({ rule, status }: Props) {
  const helperText =
    status === "error"
      ? "Nav could not verify consent status right now. Review permissions before continuing."
      : rule.description;

  return (
    <div
      data-testid="permission-locked-state"
      className="rounded-xl border border-slate-200 bg-slate-50 p-5"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Privacy Protected
      </p>

      <h3 className="mt-2 text-base font-semibold text-slate-900">
        Consent required before this action
      </h3>

      <p className="mt-2 text-sm text-slate-600">{helperText}</p>

      <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3">
        <p className="text-xs font-medium text-slate-500">
          Why this is restricted
        </p>
        <p className="mt-1 text-sm text-slate-700">
          This area can involve sensitive financial or wallet-linked data. Hushh
          only surfaces it after explicit consent is available.
        </p>
      </div>

      <button
        type="button"
        className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Review permissions
      </button>
    </div>
  );
}