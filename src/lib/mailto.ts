type Message = {
  name: string;
  email: string;
  message: string;
};

/** Builds a mailto: URL with the subject and body filled in. */
export function buildMailto(to: string, { name, email, message }: Message) {
  const subject = `Portfolio: message from ${name.trim()}`;
  const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
