import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

test("shows the application heading", () => {
  render(
    <MemoryRouter initialEntries={["/books"]}>
      <App />
    </MemoryRouter>
  );
  expect(
    screen.getByRole("heading", {
      name: "Reading Explorer and Planner",
    })
  ).toBeInTheDocument();
});

test("renders a main landmark", () => {
  render(
    <MemoryRouter initialEntries={["/books"]}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole("main")).toBeInTheDocument();
});
