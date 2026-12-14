// Slugs are stored on profiles: reword a label freely, never rename a slug.
export const USER_ROLE_IDS = [
  "sales",
  "recruiting",
  "consulting",
  "founder",
  "product_manager",
  "engineering",
  "marketing",
  "finance",
  "student",
  "other"
] as const;

export type UserRoleId = (typeof USER_ROLE_IDS)[number];

export const USER_ROLE_LABELS: Record<UserRoleId, string> = {
  sales: "Sales",
  recruiting: "Recruiting",
  consulting: "Consulting",
  founder: "Founder / Executive",
  product_manager: "Product manager",
  engineering: "Engineering",
  marketing: "Marketing",
  finance: "Finance",
  student: "Student",
  other: "Other"
};

export function isUserRoleId(value: unknown): value is UserRoleId {
  return (
    typeof value === "string" &&
    (USER_ROLE_IDS as readonly string[]).includes(value)
  );
}

export const USER_CONTEXT_MAX_CHARACTERS = 1500;
