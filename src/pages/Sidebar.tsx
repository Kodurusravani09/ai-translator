import { Menu } from "antd";
import {
  DashboardOutlined,
  TranslationOutlined,
  HistoryOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white border-r shadow-sm">
      <div className="p-5 text-2xl font-bold text-blue-600">
        Translator
      </div>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={({ key }) => navigate(key)}
        items={[
          {
            key: "/dashboard",
            icon: <DashboardOutlined />,
            label: "Dashboard",
          },
          {
            key: "/translation",
            icon: <TranslationOutlined />,
            label: "Translation",
          },
          {
            key: "/history",
            icon: <HistoryOutlined />,
            label: "History",
          },
        ]}
      />
    </div>
  );
};

export default Sidebar;
