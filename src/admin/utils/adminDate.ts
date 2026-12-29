function parseApiDate(value: string): Date {
  // Backend stores UTC timestamps (DateTime.UtcNow). SQL Server/EF may return
  // DateTimeKind.Unspecified, which serializes without a timezone marker.
  // Without a marker JS treats date-time strings as local time, which makes
  // IST users see UTC values. Treat timezone-less values as UTC.
  const hasTimezone = /([zZ]|[+-]\d{2}:\d{2})$/.test(value);
  return new Date(hasTimezone ? value : `${value}Z`);
}

export function formatAdminDate(
  value: string | null | undefined
): string {
  if (!value) {
    return "—";
  }

  const date = parseApiDate(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function formatAdminDateTime(
  value: string | null | undefined
): string {
  if (!value) {
    return "—";
  }

  const date = parseApiDate(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
}