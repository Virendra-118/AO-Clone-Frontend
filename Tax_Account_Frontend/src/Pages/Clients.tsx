
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

import { Business as addBusiness, getBusinesses } from "../Services/AuthService";

import {
  Button, Drawer, DrawerBody, DrawerHeader, DrawerHeaderTitle,
  Field, Input, Textarea, Dropdown, Option,
} from "@fluentui/react-components";

import { AddRegular, DismissRegular, SearchRegular } from "@fluentui/react-icons";

import "../styles/Clients.css";

// TYPES

type TabType = "Businesses" | "Contacts" | "Users Management";

interface Business {
  id: string;
  businessName: string;
  businessType: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  notes: string;
  status?: string;
  clientReference: string;
}

interface PaginatedResponse {
  data: Business[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

// INITIAL FORM VALUES

const initialValues = {
  businessName: "",
  businessType: "",
  contactPerson: "",
  contactNumber: "",
  email: "",
  notes: "",
};

// CLIENTS COMPONENT

const Clients = () => {
  const navigate = useNavigate();

  const handleBusinessClick = (businessId: string) => {
    navigate(`/Dashboard/TaxandAccount/${businessId}`);
  };

  // STATES

  const [activeTab, setActiveTab] = useState<TabType>("Businesses");
  const [isBusinessDrawerOpen, setIsBusinessDrawerOpen] = useState(false);
  const [isContactSectionOpen, setIsContactSectionOpen] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);

  // PAGINATION STATES

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // SEARCH AND FILTER STATES

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [businessTypeFilter, setBusinessTypeFilter] = useState("All Types");

  // FETCH BUSINESSES

  useEffect(() => {
    let cancelled = false;

    const fetchBusinesses = async () => {
      try {
        setIsLoading(true);
        setFetchError("");

        const response: PaginatedResponse = await getBusinesses(pageNumber, pageSize);

        if (cancelled) return;

        setBusinesses(response.data);
        setTotalRecords(response.totalRecords);
        setTotalPages(response.totalPages);
      } catch (error) {
        if (cancelled) return;

        console.error("Error fetching businesses:", error);
        setFetchError("Failed to load businesses.");
        setBusinesses([]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchBusinesses();

    return () => {
      cancelled = true;
    };
  }, [pageNumber, pageSize, refreshKey]);

  // FORMIK

  // const formik = useFormik({
  //   initialValues,
  //   onSubmit: async (values, { resetForm }) => {
  //     try {
  //       await addBusiness(values);

  //       setPageNumber(1);
  //       setRefreshKey(previous => previous + 1);

  //       resetForm();
  //       setIsContactSectionOpen(false);
  //       setIsBusinessDrawerOpen(false);
  //     } catch (error) {
  //       console.error("Business registration error:", error);

  //       alert(error instanceof Error ? error.message : "Something went wrong.");
  //     }
  //   },
  // });

  const formik = useFormik({
  initialValues,
  onSubmit: async (values, { resetForm }) => {
    try {
      console.log("Submitted Business Data:", values);
      console.log("Email:", values.email);

      await addBusiness(values);

      setPageNumber(1);
      setRefreshKey(previous => previous + 1);

      resetForm();
      setIsContactSectionOpen(false);
      setIsBusinessDrawerOpen(false);
    } catch (error) {
      console.error("Business registration error:", error);
      alert(error instanceof Error ? error.message : "Something went wrong.");
    }
  },
});

  

  // DRAWER HANDLERS

  const handleOpenDrawer = () => {
    formik.resetForm();
    setIsContactSectionOpen(false);
    setIsBusinessDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    formik.resetForm();
    setIsContactSectionOpen(false);
    setIsBusinessDrawerOpen(false);
  };

  // CONTACTS

  const contacts = businesses.filter(
    business => (business.contactNumber ?? "").trim() || (business.email ?? "").trim()
  );

  // UNIQUE BUSINESS TYPES

  const businessTypes = [
    "All Types",
    ...new Set(businesses.map(business => business.businessType).filter(Boolean)),
  ];

  // FILTER BUSINESSES

  const filteredBusinesses = businesses.filter(business => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (business.businessName ?? "").toLowerCase().includes(search) ||
      (business.businessType ?? "").toLowerCase().includes(search) ||
      (business.contactPerson ?? "").toLowerCase().includes(search) ||
      (business.email ?? "").toLowerCase().includes(search);

    const currentStatus = business.status ?? "Active";
    const matchesStatus = statusFilter === "All Status" || currentStatus === statusFilter;

    const matchesBusinessType =
      businessTypeFilter === "All Types" || business.businessType === businessTypeFilter;

    return matchesSearch && matchesStatus && matchesBusinessType;
  });

  // PAGINATION HANDLERS

  const handlePreviousPage = () => {
    if (pageNumber > 1) setPageNumber(previous => previous - 1);
  };

  const handleNextPage = () => {
    if (pageNumber < totalPages) setPageNumber(previous => previous + 1);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) setPageNumber(page);
  };

  // PAGINATION INFORMATION

  const startRecord = totalRecords === 0 ? 0 : (pageNumber - 1) * pageSize + 1;
  const endRecord = Math.min(pageNumber * pageSize, totalRecords);

  return (
    <div className="clients-page">
      {/* PAGE HEADER */}

      <div className="clients-header">
        <div>
          <h2>Businesses And Contacts</h2>
          <p>Manage your businesses and contacts.</p>
        </div>

        <div className="clients-actions">
          {activeTab === "Businesses" && (
            <Button appearance="primary" icon={<AddRegular />} onClick={handleOpenDrawer}>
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

      {/* TABS */}

      <div className="clients-tabs">
        {(["Businesses", "Contacts", "Users Management"] as TabType[]).map(tab => (
          <button
            type="button"
            key={tab}
            className={`clients-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* BUSINESSES TAB */}

      {activeTab === "Businesses" && (
        <div className="clients-list">
          <h3>Businesses</h3>

          <div className="business-toolbar">
            <div className="business-toolbar-left" />

            {/* SEARCH AND FILTERS */}

            <div className="business-filters">
              <Input
                className="business-search"
                placeholder="Search businesses..."
                value={searchTerm}
                onChange={(_, data) => setSearchTerm(data.value)}
                contentBefore={<SearchRegular />}
              />

              <Dropdown
                className="business-status-filter"
                placeholder="All Status"
                value={statusFilter}
                selectedOptions={[statusFilter]}
                onOptionSelect={(_, data) => setStatusFilter(data.optionValue ?? "All Status")}
              >
                <Option value="All Status">All Status</Option>
                <Option value="Active">Active</Option>
                <Option value="Inactive">Inactive</Option>
              </Dropdown>

              <Dropdown
                className="business-type-filter"
                placeholder="All Types"
                value={businessTypeFilter}
                selectedOptions={[businessTypeFilter]}
                onOptionSelect={(_, data) => setBusinessTypeFilter(data.optionValue ?? "All Types")}
              >
                {businessTypes.map(type => (
                  <Option key={type} value={type}>
                    {type}
                  </Option>
                ))}
              </Dropdown>
            </div>
          </div>

          {/* LOADING */}

          {isLoading && <p className="empty-message">Loading businesses...</p>}

          {/* ERROR */}

          {fetchError && (
            <p className="empty-message" role="alert">
              {fetchError}
            </p>
          )}

          {/* BUSINESS TABLE */}

          {!isLoading && !fetchError && (
            filteredBusinesses.length === 0 ? (
              <p className="empty-message">No businesses found.</p>
            ) : (
              <div className="business-table-wrapper">
                <table className="business-table">
                  <thead>
                    <tr>
                      <th>Client Id</th>
                      <th>Business Name</th>
                      <th>Business Type</th>
                      <th>Contact Person</th>
                      <th>Phone Number</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Notes</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredBusinesses.map(business => (
                      <tr key={business.id}>
                        <td>{business.clientReference || "-"}</td>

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
                        <td>{business.contactNumber || "-"}</td>
                        <td>{business.email || "-"}</td>

                        <td>
                          <span
                            className={`business-status ${(business.status ?? "Active").toLowerCase()}`}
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
            )
          )}

          {/* PAGINATION */}

          {!isLoading && !fetchError && totalPages > 0 && (
            <div
              className="business-pagination"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "20px",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <div
                className="pagination-info"
                style={{ fontSize: "14px", color: "#666" }}
              >
                Showing {startRecord} - {endRecord} of {totalRecords} businesses
              </div>

              <div
                className="pagination-buttons"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <Button
                  appearance="secondary"
                  disabled={pageNumber === 1}
                  onClick={handlePreviousPage}
                >
                  Previous
                </Button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => (
                  <Button
                    key={page}
                    appearance={pageNumber === page ? "primary" : "secondary"}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  appearance="secondary"
                  disabled={pageNumber >= totalPages}
                  onClick={handleNextPage}
                >
                  Next
                </Button>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span>Rows per page:</span>

                <select
                  value={pageSize}
                  onChange={event => {
                    setPageSize(Number(event.target.value));
                    setPageNumber(1);
                  }}
                  style={{
                    padding: "6px",
                    borderRadius: "4px",
                    border: "1px solid #ccc",
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CONTACTS TAB */}

      {activeTab === "Contacts" && (
        <div className="clients-list">
          <h3>Contacts</h3>

          {contacts.length === 0 ? (
            <p className="empty-message">No contacts available yet.</p>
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
                      <td>{business.contactPerson || "-"}</td>
                      <td>{business.contactPerson || "-"}</td>
                      <td>{business.contactNumber || "-"}</td>
                      <td>{business.email || "-"}</td>
                      <td>{business.notes || "-"}</td>

                      <td>
                        <span
                          className="business-name-link"
                          onClick={() => handleBusinessClick(business.id)}
                          style={{ cursor: "pointer" }}
                        >
                          {business.businessName || "-"}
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

      {/* USERS MANAGEMENT TAB */}

      {activeTab === "Users Management" && (
        <div className="clients-list">
          <h3>Users Management</h3>
          <p className="empty-message">
            No users available yet. User management will be implemented with the backend user model.
          </p>
        </div>
      )}

      {/* ADD BUSINESS DRAWER */}

      <Drawer
        className="business-drawer"
        type="overlay"
        position="end"
        size="medium"
        open={isBusinessDrawerOpen}
        onOpenChange={(_, data) => {
          if (!data.open) handleCloseDrawer();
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
          <form className="business-form" onSubmit={formik.handleSubmit}>
            {/* BUSINESS DETAILS */}

            <h3>Business Details</h3>

            <Field label="Business Type" required>
              <Dropdown
                placeholder="Select Business Type"
                value={formik.values.businessType}
                selectedOptions={formik.values.businessType ? [formik.values.businessType] : []}
                onOptionSelect={(_, data) => {
                  formik.setFieldValue("businessType", data.optionValue ?? "");
                }}
              >
                <Option value="Limited">Limited</Option>
                <Option value="LLP">LLP</Option>
                <Option value="Individual">Individual</Option>
                <Option value="Partnership">Partnership</Option>
                <Option value="Trust">Trust</Option>
              </Dropdown>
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

            {/* CONTACT DETAILS */}

         

{/* CONTACT DETAILS */}
<div className="contact-section">
  <button
    type="button"
    className="contact-section-header"
    onClick={() => setIsContactSectionOpen(previous => !previous)}
    aria-expanded={isContactSectionOpen}
  >
    <span>Contact Details</span>
    <span className="contact-toggle-icon">
      {isContactSectionOpen ? "−" : "+"}
    </span>
  </button>

  {isContactSectionOpen && (
    <div className="contact-section-body">
      <Field label="Phone Number">
        <Input
          name="contactNumber"
          type="tel"
          placeholder="Enter phone number"
          value={formik.values.contactNumber}
          onChange={(_, data) => formik.setFieldValue("contactNumber", data.value)}
        />
      </Field>

      <Field label="Contact Email">
        <Input
          name="email"
          type="email"
          placeholder="Enter email address"
          value={formik.values.email}
          onChange={(_, data) => formik.setFieldValue("email", data.value)}
        />
      </Field>

      <Field label="Notes">
        <Textarea
          name="notes"
          placeholder="Enter additional notes"
          value={formik.values.notes}
          onChange={(_, data) => formik.setFieldValue("notes", data.value)}
          resize="vertical"
        />
      </Field>
    </div>
  )}
</div>



            {/* FORM ACTIONS */}

            <div className="form-actions">
              <Button appearance="secondary" onClick={handleCloseDrawer}>
                Cancel
              </Button>

              <Button
                appearance="primary"
                type="submit"
                disabled={!formik.values.businessName.trim() || !formik.values.businessType.trim()}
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
