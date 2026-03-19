import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { store } from "./../../app/store/store";

type Props = {
  children: React.ReactNode;
};

export const AppProviders = ({ children }: Props) => {
  return (
    <Provider store={store}>
      <BrowserRouter>{children}</BrowserRouter>
    </Provider>
  );
};
