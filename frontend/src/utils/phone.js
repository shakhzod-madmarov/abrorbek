export const extractUzbekDigits = (value = "") => {
  const digits = String(value).replace(/\D/g, "");
  if (digits.startsWith("998")) return digits.slice(3, 12);
  return digits.slice(0, 9);
};

export const formatUzbekPhone = (value = "") => {
  const local = extractUzbekDigits(value);
  if (!local) return "+998 ";
  let formatted = "+998 (";
  formatted += local.slice(0, 2);
  if (local.length >= 2) formatted += ")";
  if (local.length > 2) formatted += ` ${local.slice(2, 5)}`;
  if (local.length > 5) formatted += `-${local.slice(5, 7)}`;
  if (local.length > 7) formatted += `-${local.slice(7, 9)}`;
  return formatted;
};

export const handleUzbekPhoneKeyDown = (event, currentValue, setValue) => {
  if (event.key !== "Backspace") return;
  const target = event.target;
  if (target.selectionStart !== target.selectionEnd) return;
  const cursorPos = target.selectionStart ?? currentValue.length;
  if (cursorPos <= 5) {
    event.preventDefault();
    return;
  }
  const charBefore = currentValue[cursorPos - 1];
  if (charBefore && !/\d/.test(charBefore)) {
    event.preventDefault();
    const digits = extractUzbekDigits(currentValue);
    setValue(formatUzbekPhone(digits.slice(0, -1)));
  }
};

export const isValidUzbekPhone = (value = "") => extractUzbekDigits(value).length === 9;

export const toE164Phone = (value = "") => {
  const local = extractUzbekDigits(value);
  return local.length === 9 ? `+998${local}` : "";
};
