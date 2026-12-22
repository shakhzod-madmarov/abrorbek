export const sanitizeInput = (value = "", maxLength = 300) => {
  const withoutControls = [...String(value)]
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code < 32 || code === 127 ? " " : ch;
    })
    .join("");
  return withoutControls
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
};

export const isHoneypotTriggered = (trapValue) => Boolean(String(trapValue || "").trim());
