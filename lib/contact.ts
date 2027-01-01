export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/** Builds a mailto: link with every field encoded, so "R&D" survives intact. */
export function buildMailto(to: string, { name, email, subject, message }: ContactMessage): string {
  const body = `${message}\n\n${name}\n${email}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Posts to a form service such as Formspree. Throws if it isn't accepted. */
export async function postMessage(endpoint: string, message: ContactMessage): Promise<void> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(message),
  });
  if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
}
