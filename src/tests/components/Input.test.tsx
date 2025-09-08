import React from "react";
import { render, screen } from "@testing-library/react";
import { Input } from "../../components";

describe("Input Component", () => {
  it("Should render correctly", () => {
    render(<Input placeholder="Test input"/>);
    const inputElement = screen.getByPlaceholderText(/test input/i);
    expect(inputElement).toBeInTheDocument();
  });

  test("Should apply the primary variant by default", () => {
    render(<Input placeholder="Primary variant"/>);
    const inputElement = screen.getByPlaceholderText(/primary variant/i);
    expect(inputElement).toHaveClass("border-blue-500");
    expect(inputElement).toHaveClass("text-blue-500");
    expect(inputElement).toHaveClass("focus:ring-blue-500");
  });

  it("Should apply the secondary variant when specified", () => {
    render(<Input placeholder="Secondary variant" variant="secondary"/>);
    const inputElement = screen.getByPlaceholderText(/secondary variant/i);
    expect(inputElement).toHaveClass("border-gray-500");
    expect(inputElement).toHaveClass("text-gray-500");
    expect(inputElement).toHaveClass("focus:ring-gray-500");
  });

  test("Should apply the error variant when specified", () => {
    render(<Input placeholder="Error variant" variant="error"/>);
    const inputElement = screen.getByPlaceholderText(/error variant/i);
    expect(inputElement).toHaveClass("border-red-500");
    expect(inputElement).toHaveClass("text-red-500");
    expect(inputElement).toHaveClass("focus:ring-red-500");
  });

  it("Should apply the small size when specified", () => {
    render(<Input placeholder="Small size" size="small"/>);
    const inputElement = screen.getByPlaceholderText(/small size/i);
    expect(inputElement).toHaveClass("text-sm");
  });

  test("Should apply the medium size by default", () => {
    render(<Input placeholder="Medium size"/>);
    const inputElement = screen.getByPlaceholderText(/medium size/i);
    expect(inputElement).toHaveClass("text-base");
  });

  it("Should apply the large size when specified", () => {
    render(<Input placeholder="Large size" size="large"/>);
    const inputElement = screen.getByPlaceholderText(/large size/i);
    expect(inputElement).toHaveClass("text-lg");
  });

  test("Should be disabled when the disabled props is passed", () => {
    render(<Input placeholder="Disabled input" disabled/>);
    const inputElement = screen.getByPlaceholderText(/disabled input/i);
    expect(inputElement).toBeDisabled();
  });

  it("Should not be disabled by default", () => {
    render(<Input placeholder="Enabled input"/>);
    const inputElement = screen.getByPlaceholderText(/enabled input/i);
    expect(inputElement).not.toBeDisabled();
  });

  test("Should merge custom className correctly", () => {
    render(<Input placeholder="Custom class" className="custom-class"/>);
    const inputElement = screen.getByPlaceholderText(/custom class/i);
    expect(inputElement).toHaveClass(/custom-class/i);
  });
});