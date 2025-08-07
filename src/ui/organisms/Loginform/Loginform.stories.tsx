import type { Meta, StoryObj } from "@storybook/react-vite";
import {} from "@storybook/react-vite"
import Loginform from "./Loginform";

const meta: Meta<typeof Loginform> = {
    title: "UI/Loginform",
    component: Loginform,
    };

    export const Primary: StoryObj<typeof Loginform> = {
        args: {
        children: "Hello world",
        },
        };

        export default meta;