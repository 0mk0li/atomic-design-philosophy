import type { HTMLAttributes } from "react";

interface Props extends HTMLAttributes<HTMLDivElement> {}

export default function Component(props: Props) {
  return <div {...props} />;
}
