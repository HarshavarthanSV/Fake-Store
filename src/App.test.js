import { render, screen, waitForElementToBeRemoved } from "@testing-library/react";
import axios from "axios";
import Home from "./Componentes/Home";

jest.mock("axios");

test("renders the fake store home page", async () => {
  axios.get.mockResolvedValue({ data: [] });

  render(<Home />);

  const heading = screen.getByRole("heading", { name: /fake store app/i });
  expect(heading).toBeInTheDocument();

  await waitForElementToBeRemoved(() => screen.getByText(/loading products/i));
});
