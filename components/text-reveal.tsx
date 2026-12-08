interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
}

export default function TextReveal({ children, className = '' }: TextRevealProps) {
  return <span className={className}>{children}</span>;
}
