const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export interface Registration {
  id: number;
  reg_code: string;
  name: string;
  email: string;
  phone: string | null;
  organization: string | null;
  notes: string | null;
  barcode_path: string;
  created_at: string;
  updated_at: string;
}

export interface RegistrationListResponse {
  total: number;
  items: Registration[];
}

export interface CreateRegistrationInput {
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  notes?: string;
}

export function barcodeUrl(barcode_path: string): string {
  return `${API_URL}/static/${barcode_path}`;
}

export async function createRegistration(
  data: CreateRegistrationInput
): Promise<Registration> {
  const res = await fetch(`${API_URL}/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? "Registration failed");
  }
  return res.json();
}

export async function listRegistrations(
  search?: string,
  skip = 0,
  limit = 50
): Promise<RegistrationListResponse> {
  const params = new URLSearchParams({ skip: String(skip), limit: String(limit) });
  if (search) params.set("search", search);
  const res = await fetch(`${API_URL}/registrations?${params}`);
  if (!res.ok) throw new Error("Failed to fetch registrations");
  return res.json();
}

export async function getRegistration(id: number): Promise<Registration> {
  const res = await fetch(`${API_URL}/registrations/${id}`);
  if (!res.ok) throw new Error("Registration not found");
  return res.json();
}

export async function lookupCode(code: string): Promise<Registration> {
  const res = await fetch(`${API_URL}/scan/${encodeURIComponent(code)}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail ?? "Code not found");
  }
  return res.json();
}
