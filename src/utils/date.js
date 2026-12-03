export const formatEventDate = (dateValue) => {
  if (!dateValue) return "Date TBA";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Date TBA";

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

export const formatEventDateTime = (dateValue) => {
  if (!dateValue) return "Date & Time TBA";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "Date & Time TBA";

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};

export const isFutureEventDate = (dateValue) => {
  if (!dateValue) return false;
  const timestamp = new Date(dateValue).getTime();
  return !Number.isNaN(timestamp) && timestamp > Date.now();
};