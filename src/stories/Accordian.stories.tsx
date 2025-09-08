import type { Meta, StoryObj } from "@storybook/react";
import { Accordian, AccordianSection } from "../components/Accordian";
import React from "react";

const meta: Meta<typeof Accordian> = {
  title: "Components/Accordian",
  component: Accordian,
  parameters: {
    layout: "centered",
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <AccordianSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordianSection>
        <AccordianSection title="Section 2">
          <p>Content for Section 2</p>
        </AccordianSection>
        <AccordianSection title="Section 3">
          <p>Content for Section 3</p>
        </AccordianSection>
      </>
    ),
  },
};

export const Bordered: Story = {
  args: {
    children: (
      <>
        <AccordianSection title="Section 1" variant="bordered">
          <p>Content for Section 1</p>
        </AccordianSection>
        <AccordianSection title="Section 2" variant="bordered">
          <p>Content for Section 2</p>
        </AccordianSection>
        <AccordianSection title="Section 3" variant="bordered">
          <p>Content for Section 3</p>
        </AccordianSection>
      </>
    ),
  },
};

export const Small: Story = {
  args: {
    size: "small",
    children: (
      <>
        <AccordianSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordianSection>
        <AccordianSection title="Section 2">
          <p>Content for Section 2</p>
        </AccordianSection>
      </>
    ),
  },
};

export const Large: Story = {
  args: {
    size: "large",
    children: (
      <>
        <AccordianSection title="Section 1">
          <p>Content for Section 1</p>
        </AccordianSection>
        <AccordianSection title="Section 2">
          <p>Content for Section 2</p>
        </AccordianSection>
        <AccordianSection title="Section 3">
          <p>Content for Section 3</p>
        </AccordianSection>
      </>
    ),
  },
};