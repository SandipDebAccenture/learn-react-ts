import { render, screen } from "@testing-library/react";
import Todo from "./Todo";

// Todo: Test add show and delete
describe("Todo component", () => {
  test("render the todo heading", () => {
    render(<Todo />);
    const todoForm = screen.getByRole("form");
    expect(todoForm).toBeInTheDocument();
  });
});
