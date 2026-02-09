function removePort(hostname: string) {
  return hostname.split(':')[0];
}

export function getDomainWithoutSubdomain(
  hostname: string,
): string | undefined {
  const host = removePort(hostname);

  if (host.includes('localhost') || !host.includes('.')) {
    return undefined;
  }

  const parts = host.split('.');

  return `.${parts.slice(-2).join('.')}`;
}
