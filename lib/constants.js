export const EXPENSE_CATEGORIES = {
  store: [
    { value: "rent", label: "Rent", icon: "\uD83C\uDFE0" },
    { value: "electricity", label: "Electricity", icon: "\u26A1" },
    { value: "water", label: "Water", icon: "\uD83D\uDCA7" },
    { value: "internet", label: "Internet", icon: "\uD83C\uDF10" },
    { value: "maintenance", label: "Maintenance", icon: "\uD83D\uDD27" },
    { value: "cleaning", label: "Cleaning", icon: "\uD83E\uDDF9" },
  ],
  machine: [
    { value: "ps_repair", label: "PS Repair", icon: "\uD83C\uDFAE" },
    { value: "controller", label: "Controller", icon: "\uD83D\uDD79\uFE0F" },
    { value: "game_purchase", label: "Game Purchase", icon: "\uD83D\uDCBF" },
    { value: "babyfoot_maintenance", label: "Babyfoot Fix", icon: "\u26BD" },
  ],
};

export const ALL_CATEGORIES = [
  ...EXPENSE_CATEGORIES.store,
  ...EXPENSE_CATEGORIES.machine,
];

export function getCategoryInfo(value) {
  return ALL_CATEGORIES.find((c) => c.value === value);
}

export function fmt(n) {
  return (
    new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(n) +
    " DA"
  );
}
