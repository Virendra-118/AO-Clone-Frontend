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
  Radio,
  RadioGroup,
} from "@fluentui/react-components";

import {
  AddRegular,
  DismissRegular,
  SearchRegular,
  ArrowClockwiseRegular,
} from "@fluentui/react-icons";

import "../styles/Clients.css";

// ================= TYPES =================

type TabType = "Businesses" | "Contacts" | "Users Management";
type ContactMode = "New" | "Existing";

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

// ================= BUSINESS TYPES =================

const businessTypes = [
  "Limited",
  "LLP",
  "Individual",
  "Partnership",
  "Trust",
  "Limited Partnership",
  "Charitable Company",
  "Charitable Incorporated Organisation",
  "Unincorporated Charity",
  "Proposed Company",
];

// ================= INITIAL FORM VALUES =================

const initialValues = {
  businessName: "",
  businessType: "",

  contactPerson: "",
  contactNumber: "",
  email: "",
  notes: "",

  firstName: "",
  lastName: "",
  alias: "",
  designation: "",
  mode: "",

  phoneType: "",
  emailType: "",

  contactMode: "New" as ContactMode,
  existingContactId: "",
};

// ================= COMPONENT =================

const Clients = () => {
  const navigate = useNavigate();

  // TABS

  const [activeTab, setActiveTab] =
    useState<TabType>("Businesses");

  // DRAWER

  const [isBusinessDrawerOpen, setIsBusinessDrawerOpen] =
    useState(false);

  const [isContactSectionOpen, setIsContactSectionOpen] =
    useState(false);

  // BUSINESS DATA

  const [businesses, setBusinesses] = useState<Business[]>([]);

  // PAGINATION

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // LOADING

  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // FILTERS

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All Status");

  // ================= NAVIGATION =================

  const handleBusinessClick = (businessId: string) => {
    navigate(`/Dashboard/TaxandAccount/${businessId}`);
  };

  // ================= FETCH BUSINESSES =================

  useEffect(() => {
    let cancelled = false;

    const fetchBusinesses = async () => {
      try {
        setIsLoading(true);
        setFetchError("");

        const response: PaginatedResponse =
          await getBusinesses(pageNumber, pageSize);

        if (cancelled) return;

        setBusinesses(response.data);
        setTotalRecords(response.totalRecords);
        setTotalPages(response.totalPages);
      } catch (error) {
        if (cancelled) return;

        console.error("Error fetching businesses:", error);
        setFetchError("Failed to load businesses.");
        setBusinesses([]);
        setTotalRecords(0);
        setTotalPages(0);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchBusinesses();

    return () => {
      cancelled = true;
    };
  }, [pageNumber, pageSize, refreshKey]);

  // ================= FORMIK =================

  const formik = useFormik({
    initialValues,

    onSubmit: async (values, { resetForm }) => {
      try {
        const payload = {
          ...values,

          contactPerson:
            values.contactMode === "New"
              ? `${values.firstName} ${values.lastName}`.trim()
              : values.contactPerson,
        };

        await addBusiness(payload);

        setPageNumber(1);
        setRefreshKey(previous => previous + 1);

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

  // ================= DRAWER HANDLERS =================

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

  // ================= REFRESH =================

  const handleRefresh = () => {
    setRefreshKey(previous => previous + 1);
  };

  // ================= FILTER BUSINESSES =================

  const filteredBusinesses = businesses.filter(business => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (business.businessName ?? "")
        .toLowerCase()
        .includes(search) ||
      (business.businessType ?? "")
        .toLowerCase()
        .includes(search) ||
      (business.contactPerson ?? "")
        .toLowerCase()
        .includes(search) ||
      (business.email ?? "")
        .toLowerCase()
        .includes(search) ||
      (business.clientReference ?? "")
        .toLowerCase()
        .includes(search);

    const currentStatus = business.status ?? "Active";

    const matchesStatus =
      statusFilter === "All Status" ||
      currentStatus.toLowerCase() ===
        statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  // ================= CONTACTS =================

  const contacts = businesses.filter(business =>
    Boolean(
      business.contactPerson?.trim() ||
      business.contactNumber?.trim() ||
      business.email?.trim()
    )
  );

  // ================= PAGINATION =================

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      setPageNumber(previous => previous - 1);
    }
  };

  const handleNextPage = () => {
    if (pageNumber < totalPages) {
      setPageNumber(previous => previous + 1);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setPageNumber(page);
    }
  };

  const startRecord =
    totalRecords === 0
      ? 0
      : (pageNumber - 1) * pageSize + 1;

  const endRecord = Math.min(
    pageNumber * pageSize,
    totalRecords
  );

  return (
    <div className="clients-page">
      {/* ================= TABS ================= */}

      <div className="clients-tabs">
        {(
          [
            "Businesses",
            "Contacts",
            "Users Management",
          ] as TabType[]
        ).map(tab => (
          <button
            type="button"
            key={tab}
            className={`clients-tab ${
              activeTab === tab ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ================= BUSINESSES TAB ================= */}

      {activeTab === "Businesses" && (
        <>
          <div className="business-toolbar">

            <div className="business-toolbar-left">
              <Button
                appearance="subtle"
                icon={<AddRegular />}
                onClick={handleOpenDrawer}
              >
                Add business
              </Button>

              <Button
                appearance="subtle"
                icon={<ArrowClockwiseRegular />}
                onClick={handleRefresh}
                disabled={isLoading}
              >
                Refresh
              </Button>
            </div>

            <div className="business-filters">
              <Input
                className="business-search"
                placeholder="Search..."
                contentBefore={<SearchRegular />}
                value={searchTerm}
                onChange={(_, data) =>
                  setSearchTerm(data.value)
                }
              />

              <Dropdown
                className="business-status-filter"
                value={statusFilter}
                selectedOptions={[statusFilter]}
                onOptionSelect={(_, data) =>
                  setStatusFilter(
                    data.optionValue ?? "All Status"
                  )
                }
              >
                <Option value="All Status">All Status</Option>
                <Option value="Active">Active</Option>
                <Option value="Inactive">Inactive</Option>
              </Dropdown>
            </div>
          </div>

          {isLoading && (
            <p className="empty-message">
              Loading businesses...
            </p>
          )}

          {fetchError && (
            <p className="empty-message" role="alert">
              {fetchError}
            </p>
          )}

          {!isLoading && !fetchError && (
            filteredBusinesses.length === 0 ? (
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
                      <th>Phone Number</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Notes</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredBusinesses.map(business => (
                      <tr key={business.id}>
                        <td>
                          {business.clientReference || "-"}
                        </td>

                        <td>
                          <button
                            type="button"
                            className="business-name-link"
                            onClick={() =>
                              handleBusinessClick(business.id)
                            }
                            style={{
                              border: "none",
                              background: "transparent",
                              padding: 0,
                              font: "inherit",
                              textDecoration: "underline",
                            }}
                          >
                            {business.businessName}
                          </button>
                        </td>

                        <td>{business.businessType}</td>
                        <td>{business.contactPerson || "-"}</td>
                        <td>{business.contactNumber || "-"}</td>
                        <td>{business.email || "-"}</td>

                        <td>
                          <span
                            className={`business-status ${(
                              business.status ?? "Active"
                            ).toLowerCase()}`}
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
            <div className="business-pagination">
              <div className="pagination-info">
                Showing {startRecord} - {endRecord} of{" "}
                {totalRecords} businesses
              </div>

              <div className="pagination-buttons">
                <Button
                  appearance="secondary"
                  disabled={pageNumber === 1}
                  onClick={handlePreviousPage}
                >
                  Previous
                </Button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map(page => (
                  <Button
                    key={page}
                    appearance={
                      pageNumber === page
                        ? "primary"
                        : "secondary"
                    }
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

              <div>
                <span>Rows per page: </span>

                <select
                  value={pageSize}
                  onChange={event => {
                    setPageSize(Number(event.target.value));
                    setPageNumber(1);
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>
            </div>
          )}
        </>
      )}

      {/* ================= CONTACTS TAB ================= */}

      {activeTab === "Contacts" && (
        <div className="clients-list">
          <h3>Contacts</h3>

          {isLoading ? (
            <p className="empty-message">Loading contacts...</p>
          ) : fetchError ? (
            <p className="empty-message" role="alert">
              {fetchError}
            </p>
          ) : contacts.length === 0 ? (
            <p className="empty-message">
              No contacts available yet.
            </p>
          ) : (
            <div className="business-table-wrapper">
              <table className="business-table">
                <thead>
                  <tr>
                    <th>Contact Name</th>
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
                      <td>{business.contactNumber || "-"}</td>
                      <td>{business.email || "-"}</td>
                      <td>{business.notes || "-"}</td>

                      <td>
                        <button
                          type="button"
                          className="business-name-link"
                          onClick={() =>
                            handleBusinessClick(business.id)
                          }
                          style={{
                            border: "none",
                            background: "transparent",
                            padding: 0,
                            font: "inherit",
                          }}
                        >
                          {business.businessName}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* USERS MANAGEMENT INTENTIONALLY BLANK */}

      {/* ================= ADD BUSINESS DRAWER ================= */}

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
            Add business
          </DrawerHeaderTitle>
        </DrawerHeader>

        <DrawerBody>
          <form
            className="business-form"
            onSubmit={formik.handleSubmit}
          >
            {/* BUSINESS DETAILS */}

            <div className="form-row">
              <Field label="Type" required>
                <Dropdown
                  placeholder="Select Type"
                  value={formik.values.businessType}
                  selectedOptions={
                    formik.values.businessType
                      ? [formik.values.businessType]
                      : []
                  }
                  onOptionSelect={(_, data) =>
                    formik.setFieldValue(
                      "businessType",
                      data.optionValue ?? ""
                    )
                  }
                >
                  {businessTypes.map(type => (
                    <Option key={type} value={type}>
                      {type}
                    </Option>
                  ))}
                </Dropdown>
              </Field>

              <Field label="Business name or number" required>
                <Input
                  name="businessName"
                  value={formik.values.businessName}
                  onChange={formik.handleChange}
                  placeholder="Enter business name or number"
                />
              </Field>
            </div>

            {/* CONTACT SECTION */}

            <div className="contact-section">
              <button
                type="button"
                className="contact-section-header"
                onClick={() =>
                  setIsContactSectionOpen(previous => !previous)
                }
                aria-expanded={isContactSectionOpen}
              >
                <span>
                  {isContactSectionOpen ? "− Contact" : "+ Contact"}
                </span>
              </button>

              {isContactSectionOpen && (
                <div className="contact-section-body">

                  {/* CONTACT MODE */}

                  <RadioGroup
                    layout="horizontal"
                    value={formik.values.contactMode}
                    onChange={(_, data) =>
                      formik.setFieldValue(
                        "contactMode",
                        data.value
                      )
                    }
                  >
                    <Radio
                      value="New"
                      label="Add new contact"
                    />

                    <Radio
                      value="Existing"
                      label="Link with existing contact"
                    />
                  </RadioGroup>

                  {formik.values.contactMode === "New" ? (
                    <>
                      {/* NAME */}

                      <Field label="Name">
                        <div className="form-row">
                          <Input
                            placeholder="First name"
                            value={formik.values.firstName}
                            onChange={(_, data) =>
                              formik.setFieldValue(
                                "firstName",
                                data.value
                              )
                            }
                          />

                          <Input
                            placeholder="Last name"
                            value={formik.values.lastName}
                            onChange={(_, data) =>
                              formik.setFieldValue(
                                "lastName",
                                data.value
                              )
                            }
                          />
                        </div>
                      </Field>

                      {/* ALIAS */}

                      <Field label="Alias">
                        <Input
                          placeholder="Enter alias"
                          value={formik.values.alias}
                          onChange={(_, data) =>
                            formik.setFieldValue(
                              "alias",
                              data.value
                            )
                          }
                        />
                      </Field>

                      {/* DESIGNATION AND MODE */}

                      <div className="form-row">
                        <Field label="Designation">
                          <Input
                            value={formik.values.designation}
                            onChange={(_, data) =>
                              formik.setFieldValue(
                                "designation",
                                data.value
                              )
                            }
                          />
                        </Field>

                        <Field label="Mode">
                          <Dropdown
                            placeholder="Select"
                            value={formik.values.mode}
                            selectedOptions={
                              formik.values.mode
                                ? [formik.values.mode]
                                : []
                            }
                            onOptionSelect={(_, data) =>
                              formik.setFieldValue(
                                "mode",
                                data.optionValue ?? ""
                              )
                            }
                          >
                            <Option value="Primary">
                              Primary
                            </Option>
                            <Option value="Secondary">
                              Secondary
                            </Option>
                          </Dropdown>
                        </Field>
                      </div>

                      {/* PHONE */}

                      <Field label="Phone number">
                        <div className="form-row">
                          <Input
                            type="tel"
                            placeholder="Phone number"
                            value={formik.values.contactNumber}
                            onChange={(_, data) =>
                              formik.setFieldValue(
                                "contactNumber",
                                data.value
                              )
                            }
                          />

                          <Dropdown
                            value={formik.values.phoneType}
                            selectedOptions={[
                              formik.values.phoneType,
                            ]}
                            onOptionSelect={(_, data) =>
                              formik.setFieldValue(
                                "phoneType",
                                data.optionValue ?? "Work"
                              )
                            }
                          >
                            <Option value="Home">Home</Option>
                            <Option value="Work">Work</Option>
                            <Option value="Mobile">Mobile</Option>
                          </Dropdown>
                        </div>
                      </Field>

                      {/* EMAIL */}

                      <Field label="Email">
                        <div className="form-row">
                          <Input
                            type="email"
                            placeholder="Email address"
                            value={formik.values.email}
                            onChange={(_, data) =>
                              formik.setFieldValue(
                                "email",
                                data.value
                              )
                            }
                          />

                          <Dropdown
                            value={formik.values.emailType}
                            selectedOptions={[
                              formik.values.emailType,
                            ]}
                            onOptionSelect={(_, data) =>
                              formik.setFieldValue(
                                "emailType",
                                data.optionValue ?? "Work"
                              )
                            }
                          >
                            <Option value="Home">Home</Option>
                            <Option value="Work">Work</Option>
                          </Dropdown>
                        </div>
                      </Field>

                      {/* NOTES */}

                      <Field label="Notes">
                        <Textarea
                          value={formik.values.notes}
                          onChange={(_, data) =>
                            formik.setFieldValue(
                              "notes",
                              data.value
                            )
                          }
                          resize="vertical"
                        />
                      </Field>
                    </>
                  ) : (
                    <Field label="Existing Contact ID">
                      <Input
                        placeholder="Enter existing contact ID"
                        value={formik.values.existingContactId}
                        onChange={(_, data) =>
                          formik.setFieldValue(
                            "existingContactId",
                            data.value
                          )
                        }
                      />
                    </Field>
                  )}
                </div>
              )}
            </div>

            {/* FORM ACTIONS */}

            <div className="form-actions">
              <Button
                type="button"
                appearance="secondary"
                onClick={handleCloseDrawer}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                appearance="primary"
                disabled={
                  formik.isSubmitting ||
                  !formik.values.businessName.trim() ||
                  !formik.values.businessType.trim() ||
                  (
                    isContactSectionOpen &&
                    formik.values.contactMode === "Existing" &&
                    !formik.values.existingContactId.trim()
                  )
                }
              >
                {formik.isSubmitting ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </DrawerBody>
      </Drawer>
    </div>
  );
};

export default Clients;