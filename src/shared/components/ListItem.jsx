import { Flex } from "antd";

const ListItem = ({ children, size = "lg" }) => {
  return (
    <div
      className={`[background:linear-gradient(90deg,#FEF4E8_0%,#FCE3BE_100%)_padding-box,linear-gradient(175deg,#FDE29F,#BF8612)_border-box] border-[3px] border-transparent ${size === "sm" ? "aspect-832/144" : "aspect-832/152"} rounded-[28px] p-7 shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]`}
    >
      <Flex>{children}</Flex>
    </div>
  );
};

export default ListItem;
