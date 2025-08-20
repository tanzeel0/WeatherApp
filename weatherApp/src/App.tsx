import store from "./app/store";
import Weather from "./Weather";
import { Provider } from "react-redux";

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Weather />
    </Provider>
  );
};

export default App;
