
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import {
  Business as addBusiness,
  getBusinesses,
} from "../Services/AuthService";

import {
  Button,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  Input,
  Textarea,
  Dropdown,
  Option,
} from "@fluentui/react-components";

import {
  AddRegular,
  DismissRegular,
  SearchRegular,
} from "@fluentui/react-icons";

import "../styles/Clients.css";

// Types

type TabType = "Businesses" | "Contacts" | "Users Management";

interface Business {
  id: string;
  businessName: string;
  businessType: string;
  contactPerson: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  contactEmail: string;
  notes: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Initial Form Values

const initialValues = {
  businessName: "",
  businessType: "",
  contactPerson: "",
  firstName: "",
  lastName: "",
  phoneNumber: "",
  contactEmail: "",
  notes: "",
};

const Clients = () => {

  const navigate = useNavigate();

  const handleBusinessClick = (businessId: string) => {
    navigate(`/dashboard/${businessId}`);
  };
  // Active Tab

  const [activeTab, setActiveTab] =
    useState<TabType>("Businesses");

  // Business Drawer

  const [isBusinessDrawerOpen, setIsBusinessDrawerOpen] =
    useState(false);

  // Contact Section Expand / Collapse

  const [isContactSectionOpen, setIsContactSectionOpen] =
    useState(false);

  // Business Records

  const [businesses, setBusinesses] =
    useState<Business[]>([]);

  // Search and Filter States

  const [searchTerm, setSearchTerm] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All Status");

  const [businessTypeFilter, setBusinessTypeFilter] =
    useState("All Types");

  // Fetch Businesses

  useEffect(() => {

    const fetchBusinesses = async () => {

      try {

        const data = await getBusinesses();

        setBusinesses(data);

      } catch (error) {

        console.error("Error fetching businesses:", error);

      }

    };

    fetchBusinesses();

  }, []);

  // Formik

  const formik = useFormik({
    initialValues,

    onSubmit: async (values, { resetForm }) => {

      try {

        const response = await addBusiness(values);

        const newBusiness: Business = {
          id: response.clientId,
          ...values,
          status: "Active",
        };

        setBusinesses(previous => [
          ...previous,
          newBusiness,
        ]);

        resetForm();

        setIsContactSectionOpen(false);
        setIsBusinessDrawerOpen(false);

      } catch (error) {

        console.error("Business registration error:", error);

        alert(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );

      }

    },
  });

  // Open Business Drawer

  const handleOpenDrawer = () => {
    formik.resetForm();
    setIsContactSectionOpen(false);
    setIsBusinessDrawerOpen(true);
  };

  //   const handleBusinessClick = (businessId: string) => {
  //   navigate(`/dashboard/${businessId}`);
  // };

  // Close Business Drawer

  const handleCloseDrawer = () => {
    formik.resetForm();
    setIsContactSectionOpen(false);
    setIsBusinessDrawerOpen(false);
  };

  // Get Contacts From Business Records

  const contacts = businesses.filter(business =>
    (business.firstName ?? "").trim() ||
    (business.lastName ?? "").trim() ||
    (business.phoneNumber ?? "").trim() ||
    (business.contactEmail ?? "").trim()
  );

  // Get Unique Business Types

  const businessTypes = [
    "All Types",
    ...new Set(
      businesses
        .map(business => business.businessType)
        .filter(Boolean)
    ),
  ];

  // Filter Businesses

  const filteredBusinesses = businesses.filter(business => {

    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (business.businessName ?? "").toLowerCase().includes(search) ||
      (business.businessType ?? "").toLowerCase().includes(search) ||
      (business.contactPerson ?? "").toLowerCase().includes(search) ||
      (business.contactEmail ?? "").toLowerCase().includes(search);

    // Records without status are temporarily treated as Active.

    const currentStatus = business.status ?? "Active";

    const matchesStatus =
      statusFilter === "All Status" ||
      currentStatus === statusFilter;

    const matchesBusinessType =
      businessTypeFilter === "All Types" ||
      business.businessType === businessTypeFilter;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesBusinessType
    );

  });

  return (

    <div className="clients-page">

      {/* Page Header */}

      <div className="clients-header">

        <div>
          <h2>Tax & Accounts</h2>
          <p>Manage your businesses and contacts.</p>
        </div>

        <div className="clients-actions">

          {activeTab === "Businesses" && (
            <Button
              appearance="primary"
              icon={<AddRegular />}
              onClick={handleOpenDrawer}
            >
              Add Business
            </Button>
          )}

          {activeTab === "Contacts" && (
            <Button appearance="secondary" disabled>
              Add Contact
            </Button>
          )}

          {activeTab === "Users Management" && (
            <Button appearance="secondary" disabled>
              Add User
            </Button>
          )}

        </div>

      </div>

      {/* Tabs */}

      <div className="clients-tabs">

        {(
          [
            "Businesses",
            "Contacts",
            "Users Management",
          ] as TabType[]
        ).map(tab => (

          <button
            key={tab}
            className={`clients-tab ${activeTab === tab ? "active" : ""
              }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>

        ))}

      </div>

      {/* Businesses Tab */}

      {activeTab === "Businesses" && (

        <div className="clients-list">

          <h3>Businesses</h3>

          {/* Business Toolbar */}

          <div className="business-toolbar">

            {/* Left Side - Reserved for Future Content */}

            <div className="business-toolbar-left">
              {/* Add future content here */}
            </div>

            {/* Right Side - Search and Filters */}

            <div className="business-filters">

              {/* Search */}

              <Input
                className="business-search"
                placeholder="Search businesses..."
                value={searchTerm}
                onChange={(_, data) =>
                  setSearchTerm(data.value)
                }
                contentBefore={<SearchRegular />}
              />

              {/* Status Filter */}

              <Dropdown
                className="business-status-filter"
                placeholder="All Status"
                value={statusFilter}
                selectedOptions={[statusFilter]}
                onOptionSelect={(_, data) =>
                  setStatusFilter(
                    data.optionValue ?? "All Status"
                  )
                }
              >

                <Option value="All Status">
                  All Status
                </Option>

                <Option value="Active">
                  Active
                </Option>

                <Option value="Inactive">
                  Inactive
                </Option>

              </Dropdown>

              {/* Business Type Filter */}

              <Dropdown
                className="business-type-filter"
                placeholder="All Types"
                value={businessTypeFilter}
                selectedOptions={[businessTypeFilter]}
                onOptionSelect={(_, data) =>
                  setBusinessTypeFilter(
                    data.optionValue ?? "All Types"
                  )
                }
              >

                {businessTypes.map(type => (

                  <Option key={type} value={type}>
                    {type}
                  </Option>

                ))}

              </Dropdown>

            </div>

          </div>

          {/* Business Table */}

          {filteredBusinesses.length === 0 ? (

            <p className="empty-message">
              No businesses found.
            </p>

          ) : (

            <div className="business-table-wrapper">

              <table className="business-table">

                <thead>
                  <tr>
                    <th>Client Id</th>
                    <th>Business Name</th>
                    <th>Business Type</th>
                    <th>Contact Person</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Phone Number</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBusinesses.map(business => (
                    <tr key={business.id}>

                      <td>{business.id}</td>

                      <td>
                        <span
                          onClick={() => handleBusinessClick(business.id)}
                          style={{
                            color: "#0f6cbd",
                            cursor: "pointer",
                            textDecoration: "underline",
                          }}
                        >
                          {business.businessName}
                        </span>
                      </td>

                      <td>{business.businessType}</td>

                      <td>{business.contactPerson || "-"}</td>

                      <td>{business.firstName || "-"}</td>

                      <td>{business.lastName || "-"}</td>

                      <td>{business.phoneNumber || "-"}</td>

                      <td>{business.contactEmail || "-"}</td>

                      <td>
                        <span
                          className={`business-status ${(business.status ?? "Active").toLowerCase()
                            }`}
                        >
                          {business.status ?? "Active"}
                        </span>
                      </td>

                      <td>{business.notes || "-"}</td>

                    </tr>
                  ))}
                </tbody>
              </table>

            </div>

          )}

        </div>

      )}

      {/* Contacts Tab */}

      {activeTab === "Contacts" && (

        <div className="clients-list">

          <h3>Contacts</h3>

          {contacts.length === 0 ? (

            <p className="empty-message">
              No contacts available yet.
            </p>

          ) : (

            <div className="business-table-wrapper">

              <table className="business-table">

                <thead>
                  <tr>
                    <th>Contact Name</th>
                    <th>Contact Person</th>
                    <th>Phone Number</th>
                    <th>Email</th>
                    <th>Notes</th>
                    <th>Associated Business</th>
                  </tr>
                </thead>

                <tbody>

                  {contacts.map(business => (

                    <tr key={business.id}>

                      <td>
                        {business.firstName} {business.lastName}
                      </td>

                      <td>{business.contactPerson || "-"}</td>

                      <td>{business.phoneNumber || "-"}</td>

                      <td>{business.contactEmail || "-"}</td>

                      <td>{business.notes || "-"}</td>

                      <td>
                        <span className="business-name-link" onClick={() => handleBusinessClick(business.id)}>

                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      )}

      {/* Users Management Tab */}

      {activeTab === "Users Management" && (

        <div className="clients-list">

          <h3>Users Management</h3>

          <p className="empty-message">
            No users available yet. User management
            will be implemented with the backend user model.
          </p>

        </div>

      )}

      {/* Add Business Drawer */}

      <Drawer
        className="business-drawer"
        type="overlay"
        position="end"
        size="medium"
        open={isBusinessDrawerOpen}
        onOpenChange={(_, data) => {

          if (!data.open) {
            handleCloseDrawer();
          }

        }}
      >

        <DrawerHeader>

          <DrawerHeaderTitle
            action={
              <Button
                appearance="subtle"
                icon={<DismissRegular />}
                onClick={handleCloseDrawer}
              />
            }
          >
            Add Business
          </DrawerHeaderTitle>

        </DrawerHeader>

        <DrawerBody>

          <form
            className="business-form"
            onSubmit={formik.handleSubmit}
          >

            {/* Business Details */}

            <h3>Business Details</h3>

            <Field label="Business Type" required>

              <Input
                name="businessType"
                placeholder="Enter business type"
                value={formik.values.businessType}
                onChange={formik.handleChange}
              />

            </Field>

            <Field label="Business Name or Number" required>

              <Input
                name="businessName"
                placeholder="Enter business name or number"
                value={formik.values.businessName}
                onChange={formik.handleChange}
              />

            </Field>

            <Field label="Contact Person">

              <Input
                name="contactPerson"
                placeholder="Enter contact person"
                value={formik.values.contactPerson}
                onChange={formik.handleChange}
              />

            </Field>

            {/* Collapsible Contact Details Section */}

            <div className="contact-section">

              <button
                type="button"
                className="contact-section-header"
                onClick={() =>
                  setIsContactSectionOpen(previous => !previous)
                }
                aria-expanded={isContactSectionOpen}
              >

                <span>Contact Details</span>

                <span className="contact-toggle-icon">
                  {isContactSectionOpen ? "−" : "+"}
                </span>

              </button>

              {isContactSectionOpen && (

                <div className="contact-section-body">

                  {/* First Name and Last Name */}

                  <div className="form-row">

                    <Field label="First Name">

                      <Input
                        name="firstName"
                        placeholder="First name"
                        value={formik.values.firstName}
                        onChange={formik.handleChange}
                      />

                    </Field>

                    <Field label="Last Name">

                      <Input
                        name="lastName"
                        placeholder="Last name"
                        value={formik.values.lastName}
                        onChange={formik.handleChange}
                      />

                    </Field>

                  </div>

                  {/* Phone Number */}

                  <Field label="Phone Number">

                    <Input
                      name="phoneNumber"
                      type="tel"
                      placeholder="Enter phone number"
                      value={formik.values.phoneNumber}
                      onChange={formik.handleChange}
                    />

                  </Field>

                  {/* Contact Email */}

                  <Field label="Contact Email">

                    <Input
                      name="contactEmail"
                      type="email"
                      placeholder="Enter email address"
                      value={formik.values.contactEmail}
                      onChange={formik.handleChange}
                    />

                  </Field>

                  {/* Notes */}

                  <Field label="Notes">

                    <Textarea
                      name="notes"
                      placeholder="Enter additional notes"
                      value={formik.values.notes}
                      onChange={formik.handleChange}
                      resize="vertical"
                    />

                  </Field>

                </div>

              )}

            </div>

            {/* Form Actions */}

            <div className="form-actions">

              <Button
                appearance="secondary"
                onClick={handleCloseDrawer}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                type="submit"
                disabled={
                  !formik.values.businessName.trim() ||
                  !formik.values.businessType.trim()
                }
              >
                Save Business
              </Button>

            </div>

          </form>

        </DrawerBody>

      </Drawer>

    </div>

  );

};

export default Clients;
