import { clsx } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  narrow?: boolean;
}

export function Container({
  children,
  className,
  as: Tag = "div",
  narrow = false,
}: ContainerProps) {
  return (
    <Tag
      // A max-w-* passed in className wins outright. Emitting both it and the
      // default would leave two same-specificity rules fighting, and which one
      // applies then depends on stylesheet order rather than intent.
      className={clsx(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        /\bmax-w-/.test(className ?? "") ? null : narrow ? "max-w-3xl" : "max-w-7xl",
        className
      )}
    >
      {children}
    </Tag>
  );
}
