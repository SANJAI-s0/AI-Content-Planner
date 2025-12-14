import { render, screen } from "@testing-library/react";
import Generate from "../pages/Generate";

test("renders generate ideas page", () => {
  render(<Generate />);

  expect(screen.getByText(/Generate Content Ideas/i)).toBeInTheDocument();
  expect(screen.getByText(/Generate Ideas/i)).toBeInTheDocument();
});
