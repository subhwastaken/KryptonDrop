import Link from "next/link";

type Props = {
  children: string;
  size?: "md" | "sm";
  variant?: "lime" | "ink" | "white";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button";
};

export function LandingButton({
  href,
  children,
  size = "md",
  variant = "lime",
  onClick,
  disabled,
}: Props) {
  const className = `landing-btn landing-btn--${variant}${
    size === "sm" ? " landing-btn--sm" : ""
  }`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} className={className}>
      {children}
    </button>
  );
}
