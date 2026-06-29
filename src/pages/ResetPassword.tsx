import { Form, Input, Button } from "antd";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

import airportImage from "../assets/airport-login.jpg";

import {
  showErrorNotification,
  showSuccessNotification,
} from "../utils/SuccessErrorNotifications";

const ResetPassword = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const location = useLocation();

  // Pre-fill email & current password if passed from the Login page
  useEffect(() => {
    const state = location.state as { email?: string; password?: string } | null;
    if (state?.email || state?.password) {
      form.setFieldsValue({
        email: state.email ?? "",
        currentPassword: state.password ?? "",
      });
    }
  }, [form, location.state]);

  const onFinish = async (values: any) => {
    try {
      // Backend API Integration will be added later

      console.log(values);

      showSuccessNotification(
        "Password reset successfully"
      );

      navigate("/login");
    } catch (error) {
      showErrorNotification(
        "Unable to reset password. Please try again."
      );
    }
  };

  const onFinishFailed = () => {
    showErrorNotification(
      "Please enter all required fields."
    );
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-white">
      {/* Left Side Image */}
      <div className="hidden lg:flex lg:w-1/2 min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
        <img
          src={airportImage}
          alt="Airport"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Right Side */}
      <div className="flex w-full items-center justify-center bg-white px-4 py-8 sm:px-8 lg:w-1/2 lg:justify-end lg:px-12">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl lg:mr-8 xl:mr-16">
          {/* Logo Section */}
          <div className="flex justify-center mb-7">
            <div className="flex items-center gap-2.5 rounded-full border border-[#E7D3E1] bg-gradient-to-r from-white via-[#FFF7FC] to-[#F9ECF4] px-3.5 py-2.5 shadow-[0_12px_30px_rgba(161,37,125,0.12)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#A1257D] via-[#C24C95] to-[#6F1455] shadow-md">
                <svg
                  viewBox="0 0 48 48"
                  className="h-6 w-6 text-white"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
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

          {/* Heading */}
          <h2
            className="text-center text-xl font-semibold mb-1"
            style={{ color: "#A1257D" }}
          >
            Reset Password
          </h2>

          <p className="text-center text-sm text-gray-500 mb-8">
            Your new password must be different from previously used password.
          </p>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            requiredMark={true}
            autoComplete="off"
          >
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
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Current Password */}
            <Form.Item
              className="mb-5"
              label="Current Password"
              name="currentPassword"
              rules={[
                {
                  required: true,
                  message: "Please enter your current password",
                },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Enter Current Password"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* New Password */}
            <Form.Item
              className="mb-5"
              label="New Password"
              name="newPassword"
              rules={[
                {
                  required: true,
                  message: "Please enter your new password",
                },
                {
                  min: 8,
                  message:
                    "Password must be at least 8 characters",
                },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Enter New Password"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Confirm Password */}
            <Form.Item
              className="mb-6"
              label="Confirm New Password"
              name="confirmPassword"
              dependencies={["newPassword"]}
              rules={[
                {
                  required: true,
                  message: "Please confirm your new password",
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (
                      !value ||
                      getFieldValue("newPassword") === value
                    ) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(
                        "Passwords do not match"
                      )
                    );
                  },
                }),
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Confirm New Password"
                style={{ height: "45px" }}
              />
            </Form.Item>

            {/* Login Link */}
            <div className="flex justify-end mb-5">
              <Link
                to="/login"
                className="text-sm font-medium hover:underline"
                style={{ color: "#A1257D" }}
              >
                Back to Login
              </Link>
            </div>

            {/* Reset Button */}
            <Form.Item className="mb-0">
              <Button
                htmlType="submit"
                className="w-full border-none"
                style={{
                  backgroundColor: "#A5267D",
                  color: "#fff",
                  height: "45px",
                }}
              >
                Reset Password
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;