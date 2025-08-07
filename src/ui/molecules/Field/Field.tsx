import type { HTMLProps } from "react";
import { Text, Input } from "../../atoms";
interface Props extends HTMLProps<HTMLInputElement> {
  label: string;
}

export default function Field({ className, label, ...props }: Props) {
  return (
    <div className="mb-medium flex flex-col gap-small">
      <Text as="label" htmlFor={props.id} className="mb-small">
        {label}
      </Text>
      <Input {...props} />
    </div>
  );
}
