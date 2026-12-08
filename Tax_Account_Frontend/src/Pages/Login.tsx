
import { useState } from "react";
import { useFormik } from "formik";
import { loginUser } from "../Services/AuthService";

import {
    Input,
    Button,
    Field,
} from "@fluentui/react-components";

import {
    MailRegular,
    LockClosedRegular,
    EyeRegular,
    EyeOffRegular,
} from "@fluentui/react-icons";

import "../styles/Login.css";

interface LoginValues {
    email: string;
    password: string;
}

const Login = () => {

    const [showPassword, setShowPassword] = useState(false);
    const [apiError, setApiError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const formik = useFormik<LoginValues>({

        initialValues: {
            email: "",
            password: "",
        },

        // Form Validation
        validate: (values) => {

            const errors: Partial<LoginValues> = {};

            if (!values.email.trim()) {
                errors.email = "Email is required";
            } else if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
            ) {
                errors.email = "Enter a valid email address";
            }

            if (!values.password) {
                errors.password = "Password is required";
            }

            return errors;
        },

        // Login API Integration
        onSubmit: async (values, { setSubmitting }) => {

            setApiError("");
            setSuccessMessage("");

            try {

                const response = await loginUser(values);

                console.log("Login successful:", response);

                setSuccessMessage(
                    response.message || "Login successful!"
                );

                // JWT token handling and navigation
                // will be added according to API response.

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

                {/* Login Header */}

                <div className="Login-header">

                    <h1>Login Account</h1>

                    <p>
                        Login to access your Acting Office account.
                    </p>

                </div>

                <form onSubmit={formik.handleSubmit}>

                    {/* API Error Message */}

                    {apiError && (
                        <div className="api-error">
                            {apiError}
                        </div>
                    )}

                    {/* API Success Message */}

                    {successMessage && (
                        <div className="api-success">
                            {successMessage}
                        </div>
                    )}

                    {/* Email Field */}

                    <Field
                        label="Email Address"
                        required
                        validationMessage={
                            formik.touched.email && formik.errors.email
                                ? formik.errors.email
                                : undefined
                        }
                        validationState={
                            formik.touched.email && formik.errors.email
                                ? "error"
                                : "none"
                        }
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

                    {/* Password Field */}

                    <Field
                        label="Password"
                        required
                        validationMessage={
                            formik.touched.password && formik.errors.password
                                ? formik.errors.password
                                : undefined
                        }
                        validationState={
                            formik.touched.password && formik.errors.password
                                ? "error"
                                : "none"
                        }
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
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    onKeyDown={(event) => {
                                        if (
                                            event.key === "Enter" ||
                                            event.key === " "
                                        ) {
                                            event.preventDefault();
                                            setShowPassword(!showPassword);
                                        }
                                    }}
                                >
                                    {showPassword
                                        ? <EyeOffRegular />
                                        : <EyeRegular />
                                    }
                                </span>
                            }

                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />

                    </Field>

                    {/* Submit Button */}

                    <Button
                        appearance="primary"
                        type="submit"
                        className="Login-button"
                        disabled={formik.isSubmitting}
                    >
                        {formik.isSubmitting
                            ? "Logging in..."
                            : "Login Account"
                        }
                    </Button>

                </form>

                {/* Login Footer */}

                <div className="Login-footer">

                    <p>
                        Don't have an account?{" "}
                        <a href="/Register">Register</a>
                    </p>

                </div>

            </div>

        </div>

    );

};

export default Login;
