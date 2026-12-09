import React from "react";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "./store";
import App from "./App";

test("renders App without crashing", () => {
  const { container } = render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(container.querySelector("h4")).toHaveTextContent(
    "Create React App on TypeScript with REDUX"
  );
});
