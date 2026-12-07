import type { Meta, StoryObj } from "@storybook/react";
import { Table } from "./Table";

interface UserRow extends Record<string, unknown> {
  id: string;
  name: string;
  role: string;
}

const meta: Meta<typeof Table<UserRow>> = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Table<UserRow>>;

export const Default: Story = {
  args: {
    caption: "Team Members",
    getRowKey: (row) => row.id,
    columns: [
      { key: "name", header: "Name" },
      { key: "role", header: "Role" },
    ],
    data: [
      { id: "1", name: "Tanzeel Hashmi", role: "Frontend Engineer" },
      { id: "2", name: "Aarav Mehta", role: "QA Lead" },
    ],
  },
};
