const GUEST_SESSIONS_KEY = "pinkribbon_guest_sessions";

export function getGuestSessionIds(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function addGuestSessionId(id: string): void {
  if (!id) return;
  const current = getGuestSessionIds();
  if (!current.includes(id)) {
    localStorage.setItem(GUEST_SESSIONS_KEY, JSON.stringify([...current, id]));
  }
}

export function clearGuestSessionIds(): void {
  localStorage.removeItem(GUEST_SESSIONS_KEY);
}
