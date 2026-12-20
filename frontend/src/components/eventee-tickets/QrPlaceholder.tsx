
interface QrPlaceholderProps {
  value: string;
  size?: "sm" | "lg";
}

export default function QrPlaceholder({
  value,
  size = "lg",
}: QrPlaceholderProps) {
  return (
    <div
      className={`mt-qr-placeholder mt-qr-placeholder--${size}`}
      role="img"
      aria-label="QR code preview unavailable in sample mode"
    >
      <span className="mt-qr-placeholder__icon">QR</span>
      <span className="mt-qr-placeholder__label">QR preview</span>
      <span className="mt-qr-placeholder__code">{value}</span>
    </div>
  );
}
