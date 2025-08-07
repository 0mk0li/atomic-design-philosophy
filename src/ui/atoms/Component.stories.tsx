import type { Meta, StoryObj } from "@storybook/react-vite";
import Component from "./Component";

const meta: Meta<typeof Component> = {
  title: "UI/Component",
  component: Component,
};

export const Primary: StoryObj<typeof Component> = {
  args: {
    children: "Hello world",
  },
};

export default meta;
