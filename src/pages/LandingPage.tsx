import { Button, Space, Typography } from "antd";
import {
  TranslationOutlined,
  LoginOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Paragraph } = Typography;

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #e0eaff 0%, #c7d9ff 50%, #ddd6fe 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: 0,
        padding: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "0 24px",
          maxWidth: 640,
          width: "100%",
        }}
      >
        <Title level={1} style={{ fontSize: 42, marginBottom: 16 }}>
          🌍 Airport Language Translator
        </Title>

        <Paragraph
          style={{
            fontSize: 18,
            color: "#4b5563",
            marginBottom: 40,
            lineHeight: 1.7,
          }}
        >
          Welcome to the multilingual translation platform. Instantly translate
          conversations between passengers and airport staff in multiple
          languages for seamless communication.
        </Paragraph>

        <Space size="large" wrap style={{ justifyContent: "center" }}>
          <Button
            type="primary"
            size="large"
            icon={<TranslationOutlined />}
            onClick={() => navigate("/translationpage")}
          >
            Start Translating
          </Button>

          <Button
            size="large"
            icon={<LoginOutlined />}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>

          <Button
            size="large"
            icon={<UserAddOutlined />}
            onClick={() => navigate("/register")}
          >
            Register
          </Button>
        </Space>
      </div>
    </div>
  );
};

export default LandingPage;