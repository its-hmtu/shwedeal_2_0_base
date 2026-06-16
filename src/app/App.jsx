import "@config/i18n/i18n";
import "@styles/App.css";
import useRoutes from "./routes";
import { BrowserRouter } from "react-router";
import { ConfigProvider } from "antd";
import { StyleProvider } from "@ant-design/cssinjs";

function App() {
  const routes = useRoutes();
  return (
    <StyleProvider layer hashPriority="high">
      <ConfigProvider>
        <BrowserRouter>{routes}</BrowserRouter>
      </ConfigProvider>
    </StyleProvider>
  );
}

export default App;
