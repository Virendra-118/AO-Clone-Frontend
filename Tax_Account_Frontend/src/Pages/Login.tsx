
import { useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

import { Input, Button, Field } from "@fluentui/react-components";
import { MailRegular, LockClosedRegular, EyeRegular, EyeOffRegular } from "@fluentui/react-icons";

import { loginUser } from "../Services/AuthService";
import "../styles/Login.css";

interface LoginValues {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState("");

  const formik = useFormik<LoginValues>({
    initialValues: {
      email: "",
      password: "",
    },

    // FORM VALIDATION
    validate: (values) => {
      const errors: Partial<LoginValues> = {};

      if (!values.email.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Enter a valid email address";
      }

      if (!values.password) {
        errors.password = "Password is required";
      }

      return errors;
    },

    // LOGIN API INTEGRATION
    onSubmit: async (values, { setSubmitting }) => {
      setApiError("");

      try {
        const response = await loginUser(values);

        console.log("Login successful:", response);

        // GET USER ROLE FROM API RESPONSE
        const role = response.user.role;

        // NAVIGATE TO DASHBOARD
        navigate("/Dashboard", {
          state: {
            role: role,
            user: response.user,
          },
        });
      } catch (error) {
        console.error("Login error:", error);

        setApiError(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="Login-container">
      <div className="Login-card">
        {/* LOGIN HEADER */}
        <div className="Login-header">
          <h1>Login Account</h1>
          <p>Login to access your Acting Office account.</p>
        </div>

        <form onSubmit={formik.handleSubmit}>
          {/* API ERROR MESSAGE */}
          {apiError && <div className="api-error">{apiError}</div>}

          {/* EMAIL FIELD */}
          <Field
            label="Email Address"
            required
            validationMessage={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
            validationState={formik.touched.email && formik.errors.email ? "error" : "none"}
          >
            <Input
              className="Login-input"
              placeholder="Enter your email"
              contentBefore={<MailRegular />}
              name="email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Field>

          {/* PASSWORD FIELD */}
          <Field
            label="Password"
            required
            validationMessage={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
            validationState={formik.touched.password && formik.errors.password ? "error" : "none"}
          >
            <Input
              className="Login-input"
              placeholder="Enter your password"
              contentBefore={<LockClosedRegular />}
              contentAfter={
                <span
                  className="password-toggle"
                  role="button"
                  tabIndex={0}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setShowPassword(!showPassword);
                    }
                  }}
                >
                  {showPassword ? <EyeOffRegular /> : <EyeRegular />}
                </span>
              }
              type={showPassword ? "text" : "password"}
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Field>

          {/* SUBMIT BUTTON */}
          <Button
            appearance="primary"
            type="submit"
            className="Login-button"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Logging in..." : "Login Account"}
          </Button>
        </form>

        {/* LOGIN FOOTER */}
        <div className="Login-footer">
          <p>
            Don't have an account? <a href="/Register">Register</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
