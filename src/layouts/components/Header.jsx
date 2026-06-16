import { Layout } from "antd";
const { Header: AntdHeader } = Layout;

const Header = ({
  size = "lg"
}) => {
  return <AntdHeader className={size === "sm" ? "min-h-22" : "min-h-36"}>Header</AntdHeader>;
};

export default Header;
