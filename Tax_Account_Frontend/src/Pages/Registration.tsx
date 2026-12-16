
import { useState } from "react";
import { useFormik } from "formik";
import { registerUser } from "../Services/AuthService";

import { Input, Button, Field } from "@fluentui/react-components";
import { PersonRegular, MailRegular, LockClosedRegular, EyeRegular, EyeOffRegular } from "@fluentui/react-icons";

import "../styles/Registration.css";

interface RegistrationValues {
  fullName: string;
  email: string;
  password: string;
}

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const formik = useFormik<RegistrationValues>({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
    },

    // FORM VALIDATION
    validate: (values) => {
      const errors: Partial<RegistrationValues> = {};

      if (!values.fullName.trim()) {
        errors.fullName = "Full name is required";
      }

      if (!values.email.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Enter a valid email address";
      }

      if (!values.password) {
        errors.password = "Password is required";
      } else if (values.password.length < 8) {
        errors.password = "Password must contain at least 8 characters";
      }

      return errors;
    },

    // REGISTRATION API INTEGRATION
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setApiError("");
      setSuccessMessage("");

      try {
        const response = await registerUser(values);

        console.log("Registration successful:", response);

        setSuccessMessage(response.message || "Registration successful!");

        resetForm();
        setShowPassword(false);
      } catch (error) {
        console.error("Registration error:", error);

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
    <div className="registration-container">
      <div className="registration-card">
        {/* REGISTRATION HEADER */}
        <div className="registration-header">
          <h1>Create Account</h1>
          <p>Register to access your Acting Office account.</p>
        </div>

        <form onSubmit={formik.handleSubmit}>
          {/* API ERROR MESSAGE */}
          {apiError && <div className="api-error">{apiError}</div>}

          {/* API SUCCESS MESSAGE */}
          {successMessage && <div className="api-success">{successMessage}</div>}

          {/* FULL NAME FIELD */}
          <Field
            label="Full Name"
            required
            validationMessage={formik.touched.fullName && formik.errors.fullName ? formik.errors.fullName : undefined}
            validationState={formik.touched.fullName && formik.errors.fullName ? "error" : "none"}
          >
            <Input
              className="registration-input"
              placeholder="Enter your full name"
              contentBefore={<PersonRegular />}
              name="fullName"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Field>

          {/* EMAIL FIELD */}
          <Field
            label="Email Address"
            required
            validationMessage={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
            validationState={formik.touched.email && formik.errors.email ? "error" : "none"}
          >
            <Input
              className="registration-input"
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
              className="registration-input"
              placeholder="Enter your password"
              contentBefore={<LockClosedRegular />}
              contentAfter={
                <span
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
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
            className="register-button"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        {/* REGISTRATION FOOTER */}
        <div className="registration-footer">
          <p>
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;
