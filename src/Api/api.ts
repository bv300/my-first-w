/**
 * src/Api/api.ts
 * Central API client — all fetch calls live here.
 */

export interface ContactPayload {
  name: string;
  mobile: string;
  email: string;
  message: string;
}

export async function sendContact(data: ContactPayload): Promise<unknown> {
  const baseUrl = process.env.RAIHSUITE_API_BASE_URL || 'https://staging-api.raihsuite.com/v1';
  const tenantId = Number(process.env.RAIHSUITE_TENANT_ID || process.env.TENANT_ID || 8);

  const response = await fetch(`${baseUrl}/crm/enquiries/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ...data, tenant: tenantId }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = errorBody.message || errorBody.detail || `Server error (${response.status})`;
    throw new Error(message);
  }

  return response.json();
}
