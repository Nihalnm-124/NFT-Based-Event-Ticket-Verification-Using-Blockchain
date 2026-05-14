// src/App.test.js

import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders blockchain event pass heading", () => {

  render(<App />);

  const headingElement = screen.getByText(
    /Blockchain Event Pass Verification/i
  );

  expect(headingElement).toBeInTheDocument();

});