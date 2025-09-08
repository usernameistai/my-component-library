import React from "react";
import { render, screen } from "@testing-library/react";
import Card from "../../components/Card";

describe(`Card Component`, () =>{
  // 1. Test rendering with default props
  it(`Renders with default props`, () => {
    render(<Card>Default Card</Card>);
    const cardElement = screen.getByText(/default card/i);

    expect(cardElement).toBeInTheDocument();
    expect(cardElement).toHaveClass(`w-80 h-60`);
    expect(cardElement).toHaveClass(`shadow-md`);
    expect(cardElement).toHaveClass(`border-gray-300`);
  });

  // 2. Test applying size prop (small)
  test(`Applies small size class`, () => {
    render(<Card size="small">Small Card</Card>);
    const cardElement = screen.getByText(/small card/i);

    expect(cardElement).toHaveClass(`w-64 h-48`);
  });

  // 3. Test applying size prop (large)
  it(`Applies large size class`, () => {
    render(<Card size="large">Large Card</Card>);
    const cardElement = screen.getByText(/large card/i);

    expect(cardElement).toHaveClass(`w-96 h-72`);
  });

  // 4. Test applying shadow prop (none)
  test(`Applies no shadow when shadow is 'none'`, () => {
    render(<Card shadow="none">No Shadow Card</Card>);
    const cardElement = screen.getByText(/no shadow card/i);

    expect(cardElement).toHaveClass(`shadow-none`);
  });

  // 5. Test applying shadow prop (lg)
  it(`Applies large shadow when shadow is 'lg'`, () => {
    render(<Card shadow="lg">Large Shadow Card</Card>);
    const cardElement = screen.getByText(/large shadow card/i);

    expect(cardElement).toHaveClass(`shadow-lg`);
  });

  // 6. Test applying border prop (none)
  test(`Applies no border when border is 'none'`, () => {
    render(<Card border="none">No Border Card</Card>);
    const cardElement = screen.getByText(/no border card/i);

    expect(cardElement).toHaveClass(`border-none`);
  });

  // 7. Test applying border prop (rounded)
  it(`Applies rounded border when border is 'rounded'`, () => {
    render(<Card border="rounded">Rounded Border Card</Card>);
    const cardElement = screen.getByText(/rounded border card/i);

    expect(cardElement).toHaveClass(`border-2 border-gray-300 rounded-lg`);
  });

  // 8. Test applying custom className prop
  test(`Applies addition custom className`, () => {
    render(<Card className="custom-class">Custom Class Card</Card>);
    const cardElement = screen.getByText(/custom class card/i);

    expect(cardElement).toHaveClass(`custom-class`);
  });

  // 9. Test rendering children correctly
  it(`Render children correctly`, () => {
    render(
      <Card>
        <div>Child Content</div>
      </Card>
    );
    const childElement = screen.getByText(/child content/i);

    expect(childElement).toBeInTheDocument();
  });

  // 10. Test combination of size, shadow and border props
  test(`Applies correct combination of size, shadow and border props`, () => {
    render(
      <Card size="large" shadow="sm" border="solid">
        Combined Props Card
      </Card>
    );
    const cardElement = screen.getByText(/combined props card/i);
    // console.log(`We're getting there!!!`)
    expect(cardElement).toHaveClass(`w-96 h-72`);
    expect(cardElement).toHaveClass(`shadow-sm`);
    expect(cardElement).toHaveClass(`border-gray-300`);
  });
});