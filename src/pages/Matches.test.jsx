import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import Matches from "./Matches";

jest.mock("axios");

describe("Matches", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("user", JSON.stringify({ _id: "user-1" }));
    localStorage.setItem("token", "test-token");
  });

  it("loads the current user's matches from the backend", async () => {
    axios.get.mockResolvedValue({
      data: [
        {
          _id: "match-1",
          name: "Ada",
          age: 28,
          gender: "Female",
          location: "London",
          bio: "Loves hiking"
        }
      ]
    });

    render(
      <MemoryRouter>
        <Matches />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(axios.get).toHaveBeenCalledWith(
        "http://localhost:5000/api/users/matches",
        expect.objectContaining({
          headers: { Authorization: "Bearer test-token" }
        })
      );
    });

    expect(await screen.findByText("Ada")).toBeInTheDocument();
  });
});
