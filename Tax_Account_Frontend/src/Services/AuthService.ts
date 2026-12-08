const API_URL = "http://localhost:5042/api/ActingOfficeUser";

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

export const registerUser = async (
  data: RegisterData
) => {

  const response = await fetch(
    `${API_URL}/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Registration failed"
    );
  }

  return result;
};

// Login endpoint
export const loginUser = async (values: {
    email: string;
    password: string;
}) => {

    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Login failed. Please check your credentials."
        );
    }

    return data;
};





export interface BusinessValues {
    businessName: string;
    businessType: string;
    contactPerson: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    contactEmail: string;
    notes: string;
}

export const Business = async (values: BusinessValues) => {

    const response = await fetch("http://localhost:5042/api/ClientControllers/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            businessName: values.businessName,
            businessType: values.businessType,
            contactPerson: values.contactPerson,
            firstName: values.firstName,
            lastName: values.lastName,
            contactNumber: values.phoneNumber,
            email: values.contactEmail,
            notes: values.notes,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Business registration failed.");
    }

    return data;
};

export const getBusinesses = async () => {

    const response = await fetch(
        "http://localhost:5042/api/ClientControllers/all"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch businesses");
    }

    return await response.json();
};
