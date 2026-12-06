import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

const mockBooks = [
  {
    id: "books-01",
    title: "Robot Garden",
    creator: "Mina Reed",
    category: "Science fiction",
    minutes: 240,
    description: "Fictional practice book for the science fiction collection."
  },
  {
    id: "books-02",
    title: "River Sketches",
    creator: "Leo Park",
    category: "Art",
    minutes: 180,
    description: "Fictional practice book for the art collection."
  }
];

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

test("loads and displays the book catalog", async () => {
  // Mock the fetch function to return the mockBooks data
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => mockBooks,
  }));

  try {
    render(
      <MemoryRouter initialEntries={["/books"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Robot Garden")
    ).toBeInTheDocument();

    expect(
      await screen.findByText("River Sketches")
    ).toBeInTheDocument();
  } finally {
    vi.unstubAllGlobals();
  }
});

test("filters books by search input", async () => {
  // Mock the fetch function to return the mockBooks data
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => mockBooks,
  }));
  
  try {
    render(
      <MemoryRouter initialEntries={["/books"]}>
        <App />
      </MemoryRouter>
    );

    // Wait for the books to be loaded
    await screen.findByText("Robot Garden");

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Robot" }
    }); 

    expect (
      screen.getByText("Robot Garden")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("River Sketches")
    ).not.toBeInTheDocument();
  } finally {
    vi.unstubAllGlobals();
  }
});

test("displays a message when no books match the search", async () => {
  // Mock the fetch function to return the mockBooks data
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => mockBooks,
  }));

  try {
    render(
      <MemoryRouter initialEntries={["/books"]}>
        <App />
      </MemoryRouter>
    );

    // Wait for the books to be loaded
    await screen.findByText("Robot Garden");

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Nonexistent Book" }
    });
    
    expect(
      screen.getByText("No books match your search.")
    ).toBeInTheDocument();
    expect(
      screen.queryByText("Robot Garden")
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("River Sketches")
    ).not.toBeInTheDocument();
  } finally {
    vi.unstubAllGlobals();
  }
});

test("displays an error when the form is empty", () => {
  render(
    <MemoryRouter initialEntries={["/plan/new"]}>
      <App />
    </MemoryRouter>
  );

  fireEvent.click(
    screen.getByRole("button", { 
      name: "Add to Reading Plan"
     })
    );

    expect(screen.getByRole("alert")) .toHaveTextContent(
      "Please enter a title and author."
    );  
});

test("adds a book to the reading plan", async () => {
  render(
    <MemoryRouter initialEntries={["/plan/new"]}>
      <App />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText("Book Title:"), {
    target: { value: "The Hobbit" }
  });
  fireEvent.change(screen.getByLabelText("Author:"), {
    target: { value: "J.R.R. Tolkien" }
  });
  fireEvent.change(screen.getByLabelText("Reading Time (minutes):"), {
    target: { value: "300" }
  });

  fireEvent.click(
    screen.getByRole("button", { 
      name: "Add to Reading Plan" 
    })
  );

  expect(screen.getByRole("heading", { 
      name: "My Reading Plan"
    })
    ).toBeInTheDocument();
  expect(
    screen.getByText("The Hobbit")
  ).toBeInTheDocument();
  expect(
    screen.getByText("by J.R.R. Tolkien")
  ).toBeInTheDocument();
  expect(
    screen.getByText("Reading time: 300 minutes")
  ).toBeInTheDocument();
});

test("removes a book from the reading plan", async () => {
  render(
    <MemoryRouter initialEntries={["/plan/new"]}>
      <App />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText("Book Title:"), {
    target: { value: "The Hobbit" }
  });
  fireEvent.change(screen.getByLabelText("Author:"), {
    target: { value: "J.R.R. Tolkien" }
  });
  fireEvent.change(screen.getByLabelText("Reading Time (minutes):"), {
    target: { value: "300" }
  });

  fireEvent.click(
    screen.getByRole("button", { 
      name: "Add to Reading Plan" 
    })
  );

  expect(
    await screen.findByText("The Hobbit")
  ).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", { 
      name: "Remove" 
    })
  );

  expect(
    screen.queryByText("The Hobbit")
  ).not.toBeInTheDocument();
  expect(
    screen.getByText("Your reading plan is empty.")
  ).toBeInTheDocument();
  expect(
    screen.getByText("Total reading time: 0 minutes")
  ).toBeInTheDocument();
});