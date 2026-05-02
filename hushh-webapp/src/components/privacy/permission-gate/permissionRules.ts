export type SensitivePermission = "portfolio_valuation";

export interface PermissionRule {
  title: string;
  description: string;
}

export const permissionRules: Record<SensitivePermission, PermissionRule> = {
  portfolio_valuation: {
    title: "Consent required before this action",
    description:
      "This area can involve sensitive financial or wallet-linked data. Hushh only surfaces it after explicit consent is available.",
  },
};