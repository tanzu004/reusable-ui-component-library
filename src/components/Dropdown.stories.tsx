import type { Meta, StoryObj } from "@storybook/react";
import { Dropdown } from "./Dropdown";
import { Button } from "./Button";

const meta: Meta<typeof Dropdown> = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {
  render: () => (
    <Dropdown
      trigger={<Button variant="outline">Actions</Button>}
      items={[
        { id: "edit", label: "Edit Item", onSelect: () => {} },
        { id: "dup", label: "Duplicate", onSelect: () => {} },
        { id: "del", label: "Delete", disabled: true, onSelect: () => {} },
      ]}
    />
  ),
};
