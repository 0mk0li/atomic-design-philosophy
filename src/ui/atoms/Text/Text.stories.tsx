import type { Meta, StoryObj } from "@storybook/react-vite";
import Text from "./Text";

const meta: Meta<typeof Text> = {
    title: "UI/Text",
    component: Text,
    };

    export const Primary: StoryObj<typeof Text> = {
        args: {
        children: "Hello world",
        as:"h1",
        },
        };

        export default meta;