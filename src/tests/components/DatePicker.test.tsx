import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import DatePicker from "../../components/DatePicker";

describe(`Date Picker Component`, () => {
  it(`Should render correctly with initial date`, () => {
    const handleChange = vi.fn(); // vi helper, fn is a mocking function
    render(<DatePicker selectedDate="2025-06-16" onChange={handleChange} />);

    const input = screen.getByDisplayValue("2025-06-16");
    expect(input).toBeInTheDocument();
  });

  test(`Should call onChange when date is selected`, () =>{
    const handleChange = vi.fn();
    render(<DatePicker selectedDate="2025-10-09" onChange={handleChange} />);

    const input = screen.getByDisplayValue("2025-10-09");
    fireEvent.change(input, { target: { value: "2025-08-08" } });
    expect(handleChange).toHaveBeenCalledWith("2025-08-08");
  });
});