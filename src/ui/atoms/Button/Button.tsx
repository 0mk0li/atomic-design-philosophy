import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  varient?: "regular" | "error" | "secondary";
}

export default function Button({
  className,
  varient = "regular",
  ...props
}: Props) {
  const cls = [
    className,
    "rounded",
    "h-form-element",
    "lh-form-element",
    "px-large",
    "text-base",
    "cursor-pointer",
  ];

  switch (varient) {
    case "error":
      cls.push("bg-red-light", "text-red-dark", "font-bold");
      break;
    case "secondary":
      cls.push("bg-transperant", "text-gray-minor", "px-0");
      break;
    case "regular":
    default:
      cls.push("bg-blue-light", "text-blue-dark", "font-bold");
      break;
  }
  return <button className={cls.join(" ")} {...props} />;
}
