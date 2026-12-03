export const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return "Email address is required.";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return "Please enter a valid email address.";
  }
  return "";
};

export const getPasswordChecks = (password = "") => ({
  hasUppercase: /[A-Z]/.test(password),
  hasLowercase: /[a-z]/.test(password),
  hasMinLength: password.length >= 6,
});

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required.";
  }
  const { hasUppercase, hasLowercase, hasMinLength } =
    getPasswordChecks(password);

  if (!hasUppercase) {
    return "Password must contain at least one uppercase letter.";
  }
  if (!hasLowercase) {
    return "Password must contain at least one lowercase letter.";
  }
  if (!hasMinLength) {
    return "Password must be at least 6 characters long.";
  }
  return "";
};

export const validateHttpUrl = (url, label = "URL") => {
  if (!url || !url.trim()) {
    return `${label} is required.`;
  }
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return `${label} must start with http:// or https://.`;
    }
    return "";
  } catch {
    return `Please enter a valid ${label}.`;
  }
};