import React from "react";
// import { describe, it, test, expect } from "vitest"; // "types": ["vitest/globals"], tsconfig.json resolves this
import { render, screen, fireEvent } from "@testing-library/react";
import { Accordian, AccordianSection } from "../../components/Accordian";

describe('Accordian Component', () => {
  it('Renders Accordian correctly', () => {
    render(
      <>
        <Accordian>
          <AccordianSection title='Section 1'>
            <p>Content for Section 1</p>
          </AccordianSection>
        </Accordian>
      </>
    );
    expect(screen.getByText(/section 1/i)).toBeInTheDocument();
    expect(screen.queryByText(/content for section 1/i)).not.toBeInTheDocument();
  });

  test('Toggles section content visibility', () => {
    render(
      <>
        <Accordian>
          <AccordianSection title="Section 1">
            <p>Content for Section 1</p>
          </AccordianSection>
        </Accordian>
      </>
    );
    // click the accordian once
    fireEvent.click(screen.getByText(/section 1/i));
    expect(screen.getByText(/content for section 1/i)).toBeInTheDocument();
    // click it a second time, need the event to fire a second time
    fireEvent.click(screen.getByText("Section 1")); // This has to be in quotes
    expect(screen.queryByText(/content for section 1/i)).not.toBeInTheDocument();
  });
});