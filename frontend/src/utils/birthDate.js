import { getClinicTodayStr } from "./date";

export const DMY_PLACEHOLDER = { uz: "KK.OO.YYYY", ru: "ДД.ММ.ГГГГ", en: "DD.MM.YYYY" };

export const formatDmyInput = (value = "", previous = "") => {
  const padded = String(value)
    .replace(/^(\d)[./\-\s]/, "0$1.")
    .replace(/^(\d{2})[./\-\s](\d)[./\-\s]/, "$1.0$2.");
  let digits = padded.replace(/\D/g, "").slice(0, 8);

  const deletedOnlyTheDot = previous.endsWith(".") && value === previous.slice(0, -1);
  if (deletedOnlyTheDot) digits = digits.slice(0, -1);

  if (digits.length >= 4) return `${digits.slice(0, 2)}.${digits.slice(2, 4)}.${digits.slice(4)}`;
  if (digits.length >= 2) return `${digits.slice(0, 2)}.${digits.slice(2)}`;
  return digits;
};

export const dmyToIso = (value = "") => {
  const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
  return match ? `${match[3]}-${match[2]}-${match[1]}` : "";
};

export const getBirthDateError = (value = "") => {
  if (!value.trim()) return "required";
  const iso = dmyToIso(value);
  if (!iso) return "incomplete";
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const isRealDay = date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
  if (!isRealDay || y < 1910) return "invalid";
  return iso > getClinicTodayStr() ? "future" : "";
};
