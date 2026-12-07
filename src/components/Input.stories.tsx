import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { label: "Email Address", placeholder: "you@example.com", helperText: "We will never share your email." },
};

export const WithError: Story = {
  args: { label: "Username", defaultValue: "ab", error: "Must be at least 3 characters." },
};
