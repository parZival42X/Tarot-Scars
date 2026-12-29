export function formatLongDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const abs = Math.abs(diffSeconds);

  if (abs < 60) return "just now";
  if (abs < 3600) {
    const mins = Math.round(abs / 60);
    return `${mins} min ago`;
  }
  if (abs < 86400) {
    const hours = Math.round(abs / 3600);
    return `${hours} hr${hours === 1 ? "" : "s"} ago`;
  }
  const days = Math.round(abs / 86400);
  if (days < 30) {
    return `${days} day${days === 1 ? "" : "s"} ago`;
  }
  return formatShortDate(iso);
}
