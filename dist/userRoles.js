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
];
export const USER_ROLE_LABELS = {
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
export function isUserRoleId(value) {
    return (typeof value === "string" &&
        USER_ROLE_IDS.includes(value));
}
export const USER_CONTEXT_MAX_CHARACTERS = 1500;
