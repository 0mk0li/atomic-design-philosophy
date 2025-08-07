import type { Meta, StoryObj } from "@storybook/react-vite";
import Field from "./Field";

const meta: Meta<typeof Field> = {
  title: "UI/Field",
  component: Field,
};

export const Primary: StoryObj<typeof Field> = {
  args: {
    label: "Hello",
    placeholder: "Hello world",
    id:"hello-world"
  },
};

export default meta;
