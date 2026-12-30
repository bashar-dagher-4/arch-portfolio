import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyEmailButton } from "@/features/contact/copy-email-button";

const labels = { idle: "Copy email", done: "Copied", failed: "Select the address to copy" };

function renderWithClipboard(writeText: () => Promise<void>) {
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  render(<CopyEmailButton email="a@example.com" labels={labels} />);
  fireEvent.click(screen.getByRole("button", { name: labels.idle }));
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("CopyEmailButton", () => {
  it("copies the address and confirms", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    renderWithClipboard(writeText);
    expect(await screen.findByText(labels.done)).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith("a@example.com");
  });

  it("tells the user when copying fails", async () => {
    renderWithClipboard(vi.fn().mockRejectedValue(new Error("denied")));
    expect(await screen.findByText(labels.failed)).toBeTruthy();
  });
});
