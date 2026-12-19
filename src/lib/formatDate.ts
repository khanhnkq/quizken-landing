export type VietnameseDateStyle = "long" | "short";

const DATE_ONLY_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

function extractUtcParts(
  input: string,
): { year: number; month: number; day: number } | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const dateOnlyMatch = DATE_ONLY_REGEX.exec(trimmed);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);
    const probe = new Date(Date.UTC(year, month - 1, day));
    if (
      probe.getUTCFullYear() === year &&
      probe.getUTCMonth() === month - 1 &&
      probe.getUTCDate() === day
    ) {
      return { year, month, day };
    }
    return null;
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return null;

  return {
    year: parsed.getUTCFullYear(),
    month: parsed.getUTCMonth() + 1,
    day: parsed.getUTCDate(),
  };
}

export function normalizeIsoDate(value: unknown): string | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : value.toISOString().slice(0, 10);
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed || undefined;
  }
  return undefined;
}

export function formatVietnameseDate(
  input: string | Date | null | undefined,
  style: VietnameseDateStyle = "long",
): string {
  if (!input) return "";
  if (input instanceof Date) {
    if (Number.isNaN(input.getTime())) return "";
    const day = input.getUTCDate();
    const month = input.getUTCMonth() + 1;
    const year = input.getUTCFullYear();
    return style === "short"
      ? `${day} thg ${month}, ${year}`
      : `${day} tháng ${month}, ${year}`;
  }
  const parts = extractUtcParts(input);
  if (!parts) return input.trim();

  if (style === "short") {
    return `${parts.day} thg ${parts.month}, ${parts.year}`;
  }
  return `${parts.day} tháng ${parts.month}, ${parts.year}`;
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatVietnamUtc7DateTime(unixSeconds: number): string {
  if (!Number.isFinite(unixSeconds)) return "Không hợp lệ";
  const date = new Date((unixSeconds + 7 * 3600) * 1000);
  if (Number.isNaN(date.getTime())) return "Không hợp lệ";

  const day = pad2(date.getUTCDate());
  const month = pad2(date.getUTCMonth() + 1);
  const year = date.getUTCFullYear();
  const hours = pad2(date.getUTCHours());
  const minutes = pad2(date.getUTCMinutes());
  const seconds = pad2(date.getUTCSeconds());
  return `${hours}:${minutes}:${seconds} ${day}/${month}/${year}`;
}
