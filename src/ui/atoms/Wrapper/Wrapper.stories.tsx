import type { Meta, StoryObj } from "@storybook/react-vite";
import Wrapper from "./Wrapper";

const meta: Meta<typeof Wrapper> = {
    title: "UI/Wrapper",
    component: Wrapper,
    };

    export const Primary: StoryObj<typeof Wrapper> = {
        args: {
        children: "Hello world",
        },
        };

        export default meta;