import { Form, Input, Button } from "antd";
import { Link, useNavigate } from "react-router-dom";

import airportImage from "../assets/airport-login.jpg";
import {
  showSuccessNotification,
  showErrorNotification,
} from "../utils/SuccessErrorNotifications";

const RegisterPage = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    try {
      console.log("Registration Data:", values);

      // Backend API call will be added later

      showSuccessNotification(
        "Registration successful. Please login."
      );

      navigate("/login");
    } catch (error) {
      showErrorNotification(
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">

      {/* Left Side Image */}
      <div className="hidden lg:flex lg:w-1/2 min-h-screen bg-gradient-to-br from-sky-100 to-indigo-100">
        <img
          src={airportImage}
          alt="Airport"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Side Form */}
      <div className="flex w-full items-center justify-center bg-white px-4 py-8 sm:px-8 lg:w-1/2 lg:justify-end lg:px-12">

        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl lg:mr-8 xl:mr-16">

          {/* GMR Logo Badge */}
          <div className="flex justify-center mb-7">
            <div className="flex items-center gap-2.5 rounded-full border border-[#E7D3E1] bg-gradient-to-r from-white via-[#FFF7FC] to-[#F9ECF4] px-3.5 py-2.5 shadow-[0_12px_30px_rgba(161,37,125,0.12)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#A1257D] via-[#C24C95] to-[#6F1455] shadow-md">
                <svg
                  viewBox="0 0 48 48"
                  className="h-6 w-6 text-white"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7 28.5C12.5 22.4 19.7 19 28 19c4.9 0 9.5 1.3 13 3.5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M27.5 10.5 32 25.5 20.5 20.5 15.5 29.5 14 18.5l13.5-8Z"
                    fill="currentColor"
                    opacity="0.95"
                  />
                  <path
                    d="M34 31.5c-2.4 1.8-5.7 3-9.2 3-4 0-7.9-1.5-11-4"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#A1257D]">
                  GMR
                </div>
                <div className="text-[13px] font-medium text-gray-600">
                  Translator Portal
                </div>
              </div>
            </div>
          </div>

          <h2
            className="text-center text-xl font-semibold mb-1"
            style={{ color: "#A1257D" }}
          >
            Create Account
          </h2>

          <p className="text-center text-sm text-gray-500 mb-6">
            Register to access Airport Translator
          </p>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            requiredMark={true}
            autoComplete="off"
          >
            {/* Full Name */}
            <Form.Item
              className="mb-5"
              label="Full Name"
              name="fullName"
              rules={[
                {
                  required: true,
                  message: "Please enter your full name",
                },
                {
                  min: 3,
                  message: "Name must contain at least 3 characters",
                },
              ]}
            >
              <Input
                size="large"
                placeholder="Enter Full Name"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Email */}
            <Form.Item
              className="mb-5"
              label="Email"
              name="email"
              rules={[
                {
                  required: true,
                  message: "Please enter your email",
                },
                {
                  type: "email",
                  message: "Please enter a valid email",
                },
              ]}
            >
              <Input
                size="large"
                placeholder="Enter Email"
                autoComplete="off"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Password */}
            <Form.Item
              className="mb-5"
              label="Password"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Please enter your password",
                },
                {
                  min: 6,
                  message: "Password must contain at least 6 characters",
                },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Enter Password"
                autoComplete="new-password"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Confirm Password */}
            <Form.Item
              className="mb-6"
              label="Confirm Password"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                {
                  required: true,
                  message: "Please confirm your password",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Passwords do not match")
                    );
                  },
                }),
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Confirm Password"
                autoComplete="new-password"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Register Button */}
            <Form.Item className="mt-2 mb-0">
              <Button
                htmlType="submit"
                className="w-full border-none"
                style={{
                  backgroundColor: "#A5267D",
                  color: "#ffffff",
                  height: "45px",
                }}
              >
                Register
              </Button>
            </Form.Item>
          </Form>

          {/* Login Link */}
          <div className="text-center text-sm mt-5">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#A5267D] font-medium hover:underline"
            >
              Login
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default RegisterPage;