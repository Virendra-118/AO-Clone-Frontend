import {
  useCallback,
  useEffect,
  useReducer,
  useState,
} from "react";

import type { CSSProperties } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogActions,
  Button,
  Input,
  Checkbox,
  Dropdown,
  Option,
  Spinner,
} from "@fluentui/react-components";

import {
  AddRegular,
  SearchRegular,
  EditRegular,
} from "@fluentui/react-icons";

import {
  createTaxReturn,
  getTaxReturnsByClientId,
  getBusinesses,
  type CreateTaxReturnRequest,
  type TaxReturnItem,
} from "../../Services/AuthService";

// ================= TYPES =================

type TaxReturnForm = {
  taxYear: string;
  refNo: string;
  description: string;
  importPreviousYear: boolean;
  isSA102: boolean;
  isSA103S: boolean;
  isSA104: boolean;
  isSA105: boolean;
};

type BusinessClient = {
  id: string;
  businessName: string;
  businessType: string;
  firstName: string;
  lastName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
};

type TaxpayerForm = {
  firstName: string;
  lastName: string;
  contactNumber: string;
  email: string;
  contactPerson: string;
};

type FormAction =
  | {
      type: "UPDATE";
      field: keyof TaxReturnForm;
      value: string | boolean;
    }
  | {
      type: "SET_YEAR";
      year: string;
    }
  | {
      type: "RESET";
    };

// ================= INITIAL FORM =================

const initialForm: TaxReturnForm = {
  taxYear: "",
  refNo: "",
  description: "",
  importPreviousYear: false,
  isSA102: false,
  isSA103S: false,
  isSA104: false,
  isSA105: false,
};

// ================= REDUCER =================

function formReducer(
  state: TaxReturnForm,
  action: FormAction
): TaxReturnForm {
  switch (action.type) {
    case "UPDATE":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "SET_YEAR":
      return {
        ...state,
        taxYear: action.year,
        description: action.year
          ? `Tax return for the year ${action.year}`
          : "",
      };

    case "RESET":
      return { ...initialForm };

    default:
      return state;
  }
}

// ================= HELPERS =================

const formatTaxYear = (yearId: number): string => {
  if (!Number.isInteger(yearId)) {
    return "-";
  }

  const endYear =
    yearId < 100 ? 2000 + yearId : yearId;

  return `${endYear - 1}-${String(
    endYear % 100
  ).padStart(2, "0")}`;
};

const getFullName = (
  firstName: string,
  lastName: string
): string => {
  return [firstName, lastName]
    .filter(Boolean)
    .join(" ")
    .trim();
};

// ================= COMPONENT =================

export default function TaxReturnsDashboard() {
  const navigate = useNavigate();

  const { businessId } = useParams<{
    businessId: string;
  }>();

  // Toolbar
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Active");

  // Tax Return Dialog
  const [
    isAddTaxReturnOpen,
    setIsAddTaxReturnOpen,
  ] = useState(false);

  const [form, dispatch] = useReducer(
    formReducer,
    initialForm
  );

  // Tax Returns
  const [taxReturns, setTaxReturns] = useState<
    TaxReturnItem[]
  >([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [error, setError] = useState("");
  const [listError, setListError] = useState("");

  // Taxpayer Information
  const [client, setClient] =
    useState<BusinessClient | null>(null);

  const [isClientLoading, setIsClientLoading] =
    useState(true);

  const [clientError, setClientError] = useState("");

  const [
    isEditTaxpayerOpen,
    setIsEditTaxpayerOpen,
  ] = useState(false);

  const [isUpdatingClient, setIsUpdatingClient] =
    useState(false);

  const [editError, setEditError] = useState("");

  const [taxpayerForm, setTaxpayerForm] =
    useState<TaxpayerForm>({
      firstName: "",
      lastName: "",
      contactNumber: "",
      email: "",
      contactPerson: "",
    });

  // ================= LOAD TAX RETURNS =================

  const loadTaxReturns = useCallback(async () => {
    if (!businessId) {
      setTaxReturns([]);
      setListError("Business ID is missing.");
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setListError("");

      const data = await getTaxReturnsByClientId(
        businessId
      );

      setTaxReturns(data);
    } catch (err) {
      console.error(
        "Failed to load tax returns:",
        err
      );

      setTaxReturns([]);

      setListError(
        err instanceof Error
          ? err.message
          : "Failed to load tax returns."
      );
    } finally {
      setIsLoading(false);
    }
  }, [businessId]);

  // ================= LOAD CLIENT =================

  const loadClient = useCallback(async () => {
    if (!businessId) {
      setClient(null);
      setClientError("Business ID is missing.");
      setIsClientLoading(false);
      return;
    }

    try {
      setIsClientLoading(true);
      setClientError("");
      setClient(null);

      const response = await getBusinesses();

      // Supports an array response or { data: [...] }.
      const businesses: BusinessClient[] =
        Array.isArray(response)
          ? response
          : Array.isArray(response.data)
          ? response.data
          : [];

      const selectedClient = businesses.find(
        (item) => item.id === businessId
      );

      if (!selectedClient) {
        setClientError(
          "Selected client information was not found."
        );
        return;
      }

      setClient(selectedClient);
    } catch (err) {
      console.error(
        "Failed to load client information:",
        err
      );

      setClientError(
        err instanceof Error
          ? err.message
          : "Failed to load client information."
      );
    } finally {
      setIsClientLoading(false);
    }
  }, [businessId]);

  // ================= INITIAL LOAD =================

  useEffect(() => {
    void loadTaxReturns();
    void loadClient();
  }, [loadTaxReturns, loadClient]);

  // ================= UPDATE TAX FORM =================

  const updateField = (
    field: keyof TaxReturnForm,
    value: string | boolean
  ) => {
    dispatch({
      type: "UPDATE",
      field,
      value,
    });
  };

  // ================= CREATE TAX RETURN =================

  const handleSave = async () => {
    if (isSaving) return;

    if (!businessId) {
      setError(
        "Business ID is missing. Please select a business."
      );
      return;
    }

    if (!form.taxYear) {
      setError("Please select a tax year.");
      return;
    }

    const yearId = Number(
      form.taxYear.split("-")[1]
    );

    if (!Number.isInteger(yearId)) {
      setError("Invalid tax year.");
      return;
    }

    const refNo = Number(form.refNo.trim());

    if (
      !form.refNo.trim() ||
      !Number.isSafeInteger(refNo) ||
      refNo <= 0
    ) {
      setError("Please enter a valid Ref. No.");
      return;
    }

    const values: CreateTaxReturnRequest = {
      yearId,
      refNo,
      description: form.description.trim(),
      isSA102: form.isSA102,
      isSA103S: form.isSA103S,
    };

    try {
      setIsSaving(true);
      setError("");

      const result = await createTaxReturn(
        businessId,
        values
      );

      const returnId =
        result.data?.id ??
        result.data?._id ??
        result.id ??
        result._id;

      await loadTaxReturns();

      dispatch({ type: "RESET" });
      setIsAddTaxReturnOpen(false);

      if (!returnId) {
        setListError(
          "Tax Return saved, but Return ID was not received. Open it from the list."
        );
        return;
      }

    navigate(
  `/Dashboard/TaxandAccount/${encodeURIComponent(businessId)}/return/${encodeURIComponent(String(returnId))}/sa100`
);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create tax return."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ================= CANCEL TAX RETURN =================

  const handleCancel = () => {
    if (isSaving) return;

    dispatch({ type: "RESET" });
    setError("");
    setIsAddTaxReturnOpen(false);
  };

  // ================= EDIT TAX RETURN =================

  const handleEdit = (item: TaxReturnItem) => {
  const returnId = item.id;

  if (!returnId || !businessId) {
    setListError(
      "Return ID or Business ID is missing."
    );
    return;
  }

  navigate(
    `/Dashboard/TaxandAccount/${encodeURIComponent(businessId)}/return/${encodeURIComponent(String(returnId))}/sa100`
  );
};

  // ================= OPEN TAXPAYER EDIT =================

  const handleOpenTaxpayerEdit = () => {
    if (!client) return;

    setTaxpayerForm({
      firstName: client.firstName ?? "",
      lastName: client.lastName ?? "",
      contactNumber: client.contactNumber ?? "",
      email: client.email ?? "",
      contactPerson: client.contactPerson ?? "",
    });

    setEditError("");
    setIsEditTaxpayerOpen(true);
  };

  // ================= UPDATE TAXPAYER FIELD =================

  const updateTaxpayerField = (
    field: keyof TaxpayerForm,
    value: string
  ) => {
    setTaxpayerForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ================= SAVE TAXPAYER =================

  const handleUpdateTaxpayer = async () => {
    if (!client || isUpdatingClient) return;

    if (
      !taxpayerForm.firstName.trim() &&
      !taxpayerForm.lastName.trim()
    ) {
      setEditError("Please enter the taxpayer name.");
      return;
    }

    if (!taxpayerForm.email.trim()) {
      setEditError("Please enter an email address.");
      return;
    }

    const updatedClient: BusinessClient = {
      ...client,
      firstName: taxpayerForm.firstName.trim(),
      lastName: taxpayerForm.lastName.trim(),
      contactNumber:
        taxpayerForm.contactNumber.trim(),
      email: taxpayerForm.email.trim(),
      contactPerson:
        taxpayerForm.contactPerson.trim(),
    };

    try {
      setIsUpdatingClient(true);
      setEditError("");

      const response = await fetch(
        "http://localhost:5042/api/ClientControllers/update",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedClient),
        }
      );

      if (!response.ok) {
        const responseText = await response.text();

        let message = "Failed to update taxpayer information.";

        try {
          const data = JSON.parse(responseText);
          message = data.message || message;
        } catch {
          // Keep the default error message.
        }

        throw new Error(message);
      }

      // Update the panel with the saved values
      setClient(updatedClient);
      setIsEditTaxpayerOpen(false);

      // Reload the latest data from MongoDB
      void loadClient();
    } catch (err) {
      setEditError(
        err instanceof Error
          ? err.message
          : "Failed to update taxpayer information."
      );
    } finally {
      setIsUpdatingClient(false);
    }
  };

  // ================= SEARCH =================

  const filteredTaxReturns = taxReturns.filter(
    (item) => {
      const searchValue = search
        .trim()
        .toLowerCase();

      const refNo = String(item.refNo ?? "");
      const taxYear = formatTaxYear(item.yearId);
      const description = (
        item.description ?? ""
      ).toLowerCase();

      return (
        refNo.toLowerCase().includes(searchValue) ||
        taxYear.toLowerCase().includes(searchValue) ||
        description.includes(searchValue)
      );
    }
  );

  // ================= UI =================

  return (
    <div>
      {/* ================= MAIN LAYOUT ================= */}

      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        {/* ================= LEFT SECTION ================= */}

        <div
          style={{
            flex: "3 1 600px",
            minWidth: 0,
          }}
        >
          {/* TOOLBAR */}

          <div className="tax-toolbar">
            <Button
              appearance="subtle"
              icon={<AddRegular />}
              onClick={() => {
                setError("");
                setIsAddTaxReturnOpen(true);
              }}
            >
              Tax Return
            </Button>

            <div className="tax-toolbar-right">
              <Input
                placeholder="Search..."
                value={search}
                onChange={(_, data) =>
                  setSearch(data.value)
                }
                contentBefore={<SearchRegular />}
              />

              <Dropdown
                value={status}
                selectedOptions={[status]}
                onOptionSelect={(_, data) =>
                  setStatus(
                    data.optionValue ?? "Active"
                  )
                }
              >
                <Option value="Active">
                  Active
                </Option>

                <Option value="Draft">
                  Draft
                </Option>

                <Option value="Submitted">
                  Submitted
                </Option>
              </Dropdown>
            </div>
          </div>

          {/* TAX RETURN TABLE */}

          <div
            style={{
              marginTop: 20,
              width: "100%",
              overflowX: "auto",
              backgroundColor: "#fff",
              border: "1px solid #e5e5e5",
              borderRadius: 6,
            }}
          >
            {listError && (
              <div
                role="alert"
                style={{
                  padding: 12,
                  color: "#d13438",
                  fontSize: 13,
                }}
              >
                {listError}
              </div>
            )}

            {isLoading ? (
              <div
                style={{
                  padding: 30,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Spinner label="Loading tax returns..." />
              </div>
            ) : (
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 13,
                  textAlign: "left",
                }}
              >
                <thead>
                  <tr
                    style={{
                      backgroundColor: "#f3f3f3",
                      borderBottom: "1px solid #ddd",
                    }}
                  >
                    <th style={headerStyle}>
                      Ref. No.
                    </th>

                    <th style={headerStyle}>
                      Tax Year
                    </th>

                    <th style={headerStyle}>
                      Description
                    </th>

                    <th style={headerStyle}>
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTaxReturns.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        style={{
                          padding: 30,
                          textAlign: "center",
                          color: "#777",
                        }}
                      >
                        No tax returns found.
                      </td>
                    </tr>
                  ) : (
                    filteredTaxReturns.map((item) => (
                      <tr
                        key={item.id}
                        style={{
                          borderBottom:
                            "1px solid #e5e5e5",
                        }}
                      >
                        <td style={cellStyle}>
                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(item)
                            }
                            style={{
                              border: "none",
                              background: "transparent",
                              color: "#0067c0",
                              cursor: "pointer",
                              padding: 0,
                              textDecoration: "underline",
                            }}
                          >
                            TR-{item.refNo}
                          </button>
                        </td>

                        <td style={cellStyle}>
                          {formatTaxYear(item.yearId)}
                        </td>

                        <td style={cellStyle}>
                          {item.description || "-"}
                        </td>

                        <td style={cellStyle}>
                          <Button
                            appearance="subtle"
                            size="small"
                            icon={<EditRegular />}
                            onClick={() =>
                              handleEdit(item)
                            }
                          >
                            Edit
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* ================= RIGHT SECTION ================= */}

        <aside
          style={{
            flex: "1 1 260px",
            minWidth: 0,
            backgroundColor: "#f5f6fa",
            borderRadius: 8,
            padding: 16,
            boxSizing: "border-box",
          }}
        >
          {/* TAXPAYER HEADING */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "#0067c0",
              }}
            >
              Taxpayer Information
            </span>

            <Button
              appearance="subtle"
              icon={<EditRegular />}
              aria-label="Edit taxpayer information"
              disabled={!client || isClientLoading}
              onClick={handleOpenTaxpayerEdit}
            />
          </div>

          {/* TAXPAYER DETAILS */}

          <div
            style={{
              backgroundColor: "#fff",
              borderRadius: 10,
              padding: 18,
              minHeight: 250,
              boxSizing: "border-box",
            }}
          >
            {isClientLoading ? (
              <Spinner label="Loading taxpayer..." />
            ) : clientError ? (
              <div
                role="alert"
                style={{
                  color: "#d13438",
                  fontSize: 13,
                }}
              >
                {clientError}
              </div>
            ) : client ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div>
                  <div style={labelStyle}>
                    Full Name
                  </div>

                  <div style={valueStyle}>
                    {getFullName(
                      client.firstName,
                      client.lastName
                    ) || client.businessName || "-"}
                  </div>
                </div>

                <div>
                  <div style={labelStyle}>
                    Phone
                  </div>

                  <div style={valueStyle}>
                    {client.contactNumber || "-"}
                  </div>
                </div>

                <div>
                  <div style={labelStyle}>
                    Email
                  </div>

                  <div
                    style={{
                      ...valueStyle,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {client.email || "-"}
                  </div>
                </div>

                <div>
                  <div style={labelStyle}>
                    Contact Person
                  </div>

                  <div style={valueStyle}>
                    {client.contactPerson || "-"}
                  </div>
                </div>
              </div>
            ) : (
              <div style={labelStyle}>
                No taxpayer information available.
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ================= ADD TAX RETURN DIALOG ================= */}

      <Dialog
        open={isAddTaxReturnOpen}
        onOpenChange={(_, data) => {
          if (!isSaving && !data.open) {
            handleCancel();
          }
        }}
      >
        <DialogSurface
          style={{
            width: 700,
            maxWidth: "90%",
          }}
        >
          <DialogBody>
            <DialogTitle>
              Add Tax Return
            </DialogTitle>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                marginTop: 16,
              }}
            >
              {/* TAX YEAR & REF NO */}

              <div
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: "1 1 180px" }}>
                  <label>Tax Year</label>

                  <Dropdown
                    placeholder="Select"
                    value={form.taxYear}
                    selectedOptions={
                      form.taxYear
                        ? [form.taxYear]
                        : []
                    }
                    onOptionSelect={(_, data) =>
                      dispatch({
                        type: "SET_YEAR",
                        year: data.optionValue ?? "",
                      })
                    }
                  >
                    <Option value="2026-27">
                      2026-27
                    </Option>

                    <Option value="2025-26">
                      2025-26
                    </Option>

                    <Option value="2024-25">
                      2024-25
                    </Option>
                  </Dropdown>
                </div>

                <div style={{ flex: "1 1 180px" }}>
                  <label>Ref. No.</label>

                  <Input
                    value={form.refNo}
                    onChange={(_, data) =>
                      updateField(
                        "refNo",
                        data.value
                      )
                    }
                  />
                </div>
              </div>

              {/* DESCRIPTION */}

              <div>
                <label>Description</label>

                <Input
                  style={{ width: "100%" }}
                  value={form.description}
                  onChange={(_, data) =>
                    updateField(
                      "description",
                      data.value
                    )
                  }
                />
              </div>

              <hr />

              {/* IMPORT PREVIOUS YEAR */}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>
                  Import from previous year?
                </span>

                <Checkbox
                  checked={form.importPreviousYear}
                  onChange={(_, data) =>
                    updateField(
                      "importPreviousYear",
                      data.checked === true
                    )
                  }
                />
              </div>

              {/* SOURCES OF INCOME */}

              <div>
                <div
                  style={{
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  Sources of Income
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(2, minmax(0, 1fr))",
                    gap: 12,
                  }}
                >
                  <Checkbox
                    label="Employment (SA102)"
                    checked={form.isSA102}
                    onChange={(_, data) =>
                      updateField(
                        "isSA102",
                        data.checked === true
                      )
                    }
                  />

                  <Checkbox
                    label="Self Employment (SA103)"
                    checked={form.isSA103S}
                    onChange={(_, data) =>
                      updateField(
                        "isSA103S",
                        data.checked === true
                      )
                    }
                  />

                  <Checkbox
                    label="Partnership (SA104)"
                    checked={form.isSA104}
                    onChange={(_, data) =>
                      updateField(
                        "isSA104",
                        data.checked === true
                      )
                    }
                  />

                  <Checkbox
                    label="UK Property (SA105)"
                    checked={form.isSA105}
                    onChange={(_, data) =>
                      updateField(
                        "isSA105",
                        data.checked === true
                      )
                    }
                  />
                </div>
              </div>

              <span
                style={{
                  color: "#0f6cbd",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                More
              </span>

              {error && (
                <div
                  role="alert"
                  style={{
                    color: "#d13438",
                    fontSize: 13,
                  }}
                >
                  {error}
                </div>
              )}
            </div>

            <DialogActions>
              <Button
                appearance="secondary"
                disabled={isSaving}
                onClick={handleCancel}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                disabled={isSaving}
                onClick={handleSave}
              >
                {isSaving ? "Saving..." : "Save"}
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      {/* ================= EDIT TAXPAYER DIALOG ================= */}

      <Dialog
        open={isEditTaxpayerOpen}
        onOpenChange={(_, data) => {
          if (!isUpdatingClient && !data.open) {
            setIsEditTaxpayerOpen(false);
            setEditError("");
          }
        }}
      >
        <DialogSurface
          style={{
            width: 520,
            maxWidth: "90%",
          }}
        >
          <DialogBody>
            <DialogTitle>
              Edit Taxpayer Information
            </DialogTitle>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                marginTop: 18,
              }}
            >
              {/* FULL NAME */}

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: "1 1 180px" }}>
                  <label>First Name</label>

                  <Input
                    style={{ width: "100%" }}
                    value={taxpayerForm.firstName}
                    onChange={(_, data) =>
                      updateTaxpayerField(
                        "firstName",
                        data.value
                      )
                    }
                  />
                </div>

                <div style={{ flex: "1 1 180px" }}>
                  <label>Last Name</label>

                  <Input
                    style={{ width: "100%" }}
                    value={taxpayerForm.lastName}
                    onChange={(_, data) =>
                      updateTaxpayerField(
                        "lastName",
                        data.value
                      )
                    }
                  />
                </div>
              </div>

              {/* PHONE */}

              <div>
                <label>Phone</label>

                <Input
                  style={{ width: "100%" }}
                  value={taxpayerForm.contactNumber}
                  onChange={(_, data) =>
                    updateTaxpayerField(
                      "contactNumber",
                      data.value
                    )
                  }
                />
              </div>

              {/* EMAIL */}

              <div>
                <label>Email</label>

                <Input
                  type="email"
                  style={{ width: "100%" }}
                  value={taxpayerForm.email}
                  onChange={(_, data) =>
                    updateTaxpayerField(
                      "email",
                      data.value
                    )
                  }
                />
              </div>

              {/* CONTACT PERSON */}

              <div>
                <label>Contact Person</label>

                <Input
                  style={{ width: "100%" }}
                  value={taxpayerForm.contactPerson}
                  onChange={(_, data) =>
                    updateTaxpayerField(
                      "contactPerson",
                      data.value
                    )
                  }
                />
              </div>

              {/* ERROR */}

              {editError && (
                <div
                  role="alert"
                  style={{
                    color: "#d13438",
                    fontSize: 13,
                  }}
                >
                  {editError}
                </div>
              )}
            </div>

            <DialogActions>
              <Button
                appearance="secondary"
                disabled={isUpdatingClient}
                onClick={() => {
                  setIsEditTaxpayerOpen(false);
                  setEditError("");
                }}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                disabled={isUpdatingClient}
                onClick={handleUpdateTaxpayer}
              >
                {isUpdatingClient
                  ? "Saving..."
                  : "Save Changes"}
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
}

// ================= STYLES =================

const headerStyle: CSSProperties = {
  padding: "12px 14px",
  fontWeight: 600,
  color: "#0067c0",
  whiteSpace: "nowrap",
};

const cellStyle: CSSProperties = {
  padding: "10px 14px",
  color: "#333",
};

const labelStyle: CSSProperties = {
  color: "#777",
  fontSize: 12,
  marginBottom: 6,
};

const valueStyle: CSSProperties = {
  color: "#222",
  fontSize: 13,
  fontWeight: 500,
};