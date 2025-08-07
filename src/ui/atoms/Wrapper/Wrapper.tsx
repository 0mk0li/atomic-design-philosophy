import type { HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement>;

export default function Wrapper({ className, ...props }: Props) {
  const cls = [className, "p-large", "bg-bg", "rounded", "shadow-card"];

  return <div className={cls.join(" ")} {...props} />;
}
