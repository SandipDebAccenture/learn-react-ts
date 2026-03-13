import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

// describe: group of test cases
describe("Counter Component", () => {
  // test: single test case
  test("render initial count", () => {
    // Arrange
    render(<Counter />);

    const count = screen.getByText(/count: 0/i);

    // Assert
    expect(count).toBeInTheDocument();
  });

  test("increments count when button clicked", async () => {
    // Arrange
    render(<Counter />);

    const button = screen.getByRole("button", {
      name: /increment/i,
    });
    // Act
    await userEvent.click(button);

    // Assert
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
  });
});
