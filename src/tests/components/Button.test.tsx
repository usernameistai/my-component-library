import React from "react";
// import { describe, it, test, expect } from "vitest"; // "types": ["vitest/globals"], tsconfig.json resolves this
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "../../components/Button/Button.js";

describe("Button component", () => {
  it("Should render a button with default styles", () => {
    render(<Button>Click Me!</Button>)
    const button = screen.getByRole("button");

    expect(button).toHaveTextContent(/click me/i);
    expect(button).toHaveClass(/bg-blue-500/i);
    expect(button).toHaveClass(/text-white/i);
    expect(button).toHaveClass(/text-base/i);

    expect(button).not.toBeDisabled();
  });

  test("Should render a button with a secondary variant", () => {
    render(<Button variant="secondary">Click Me!</Button>);
    const button = screen.getByRole("button");

    expect(button).toHaveClass(/bg-gray-500/i);
    expect(button).toHaveClass(/text-black/i);
  });

  it("Should render a button with small size", () => {
    render(<Button size="small">Click Me!</Button>);
    const button = screen.getByRole("button");

    expect(button).toHaveClass(/text-sm/i);
  });

  test("Should render a button with large size", () => {
    render(<Button size="large">Click Me!</Button>);
    const button = screen.getByRole("button");
    
    expect(button).toHaveClass(/text-lg/i);
  });

  it("Should render a disabled button", () => {
    render(<Button disabled={true}>Click Me!</Button>);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    expect(button).toHaveClass(/bg-gray-300/i);
    expect(button).toHaveClass(/text-gray-600/i);
    expect(button).toHaveClass(/cursor-not-allowed/i);
  });

  test("Should merge custom class name with default styles", () => {
    render(<Button className="custom-class">Click Me!</Button>);
    const button = screen.getByRole('button');

    expect(button).toHaveClass(/custom-class/i);
    expect(button).toHaveClass(/bg-blue-500/i);
  });

  it("Should render button with correct children text", () => {
    render(<Button>Submit</Button>);
    const button = screen.getByRole('button');

    expect(button).toHaveTextContent(/submit/i);
  });
});