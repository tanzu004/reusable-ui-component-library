import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Modal } from "../components/Modal";
import { Dropdown } from "../components/Dropdown";
import { Table } from "../components/Table";

describe("Reusable UI Component Library", () => {
  it("renders Button variants and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button variant="danger" size="lg" onClick={onClick}>
        Delete
      </Button>
    );

    const btn = screen.getByRole("button", { name: "Delete" });
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("associates Input label and error with ARIA attributes", () => {
    render(<Input label="Email" error="Invalid email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Invalid email");
  });

  it("opens and closes Modal using Radix Dialog accessibility", async () => {
    const user = userEvent.setup();
    render(
      <Modal trigger={<Button>Open</Button>} title="Settings" description="Update preferences">
        <p>Modal content</p>
      </Modal>
    );

    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Modal content")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /close modal/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens Dropdown menu and triggers item onSelect", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(
      <Dropdown
        trigger={<Button>Menu</Button>}
        items={[
          { id: "edit", label: "Edit", onSelect: onEdit },
          { id: "remove", label: "Remove", disabled: true, onSelect: vi.fn() },
        ]}
      />
    );

    await user.click(screen.getByRole("button", { name: "Menu" }));
    const editItem = screen.getByRole("menuitem", { name: "Edit" });
    await user.click(editItem);
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("renders Table rows and empty state", () => {
    interface Row extends Record<string, unknown> {
      id: string;
      name: string;
    }
    const { rerender } = render(
      <Table<Row>
        data={[{ id: "1", name: "Button" }]}
        columns={[{ key: "name", header: "Component" }]}
        getRowKey={(r) => r.id}
      />
    );
    expect(screen.getByRole("columnheader", { name: "Component" })).toBeInTheDocument();
    expect(screen.getByText("Button")).toBeInTheDocument();

    rerender(
      <Table<Row>
        data={[]}
        columns={[{ key: "name", header: "Component" }]}
        getRowKey={(r) => r.id}
        emptyMessage="Nothing here"
      />
    );
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });
});
