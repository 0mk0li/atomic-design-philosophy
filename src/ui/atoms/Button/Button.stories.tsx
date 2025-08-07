import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button";

const meta: Meta<typeof Button> = {
    title: "UI/Button",
    component: Button,
    };

    export const Primary: StoryObj<typeof Button> = {
        args: {
        children: "Hello world",
        },
        };

        export default meta;