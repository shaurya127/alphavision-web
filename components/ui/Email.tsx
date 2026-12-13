export function Email({ address, className = "font-medium underline decoration-accent/50 underline-offset-4" }: { address: string; className?: string }) {
  return (
    <a href={`mailto:${address}`} className={className}>
      {address}
    </a>
  );
}
