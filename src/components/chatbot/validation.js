// Validation for the three enquiry fields. Each validator returns { value } (cleaned, ready to send) or { error }.

export const validateName = (raw) => {
  const value = raw.trim().replace(/\s+/g, " ");
  if (!value) return { error: "Please enter your name to continue." };
  // letters of any script (Hindi names included) with spaces, dots, apostrophes and hyphens
  if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(value)) return { error: "Please use letters only, for example Rahul Sharma." };
  if ((value.match(/\p{L}/gu) || []).length < 2) return { error: "That looks too short. Please enter your full name." };
  return { value };
};

export const validateEmail = (raw) => {
  const value = raw.trim();
  if (!value) return { error: "Please enter your email address to continue." };
  const ok = /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/.test(value) && !value.includes("..");
  return ok ? { value } : { error: "That email doesn't look right. It should look like name@company.com." };
};

// Sent as +<country><number>, e.g. +919876543210. Numbers without a country code are treated as Indian mobiles.
export const validatePhone = (raw) => {
  const typed = raw.trim();
  if (!typed) return { error: "Please enter your phone number to continue." };
  const bad = { error: "Please enter a 10-digit mobile number, or include your country code, like +27." };
  if (!/^\+?[\d\s().-]+$/.test(typed)) return bad;
  const digits = typed.replace(/\D/g, "");
  if (typed.startsWith("+") && !digits.startsWith("91")) return /^[1-9]\d{7,14}$/.test(digits) ? { value: `+${digits}` } : bad;
  const local = digits.replace(/^(?:0|91)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(local) ? { value: `+91${local}` } : bad;
};

export const VALIDATE = { name: validateName, email: validateEmail, phone: validatePhone };

export const formatPhone = (p) => (/^\+91\d{10}$/.test(p) ? `+91 ${p.slice(3, 8)} ${p.slice(8)}` : p);
