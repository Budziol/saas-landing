type Props = React.ReactNode;

export function PrimaryButton({
  children,
  className,
}: {
  children: Props;
  className?: string;
}) {
  return (
    <button
      className={`px-4 py-3 text-sm rounded-4xl bg-main text-white hover:bg-main-hovered whitespace-nowrap cursor-pointer shadow ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  className,
}: {
  children: Props;
  className?: string;
}) {
  return (
    <button
      className={`px-4 py-2 text-sm rounded-4xl bg-white text-main hover:bg-gray-50 whitespace-nowrap cursor-pointer shadow ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className,
}: {
  children: Props;
  className?: string;
}) {
  return (
    <button
      className={`px-4 py-2 text-sm rounded-4xl bg-transparent hover:bg-gray-100 whitespace-nowrap cursor-pointer shadow ${className}`}
    >
      {children}
    </button>
  );
}
