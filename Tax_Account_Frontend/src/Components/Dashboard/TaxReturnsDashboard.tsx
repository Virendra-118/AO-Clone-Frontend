
import { useReducer, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {Dialog, DialogSurface, DialogBody, DialogTitle, DialogActions, Button, Input, Checkbox, Dropdown,Option,} from "@fluentui/react-components";
import { AddRegular, SearchRegular} from "@fluentui/react-icons";
import {createTaxReturn,type CreateTaxReturnRequest,} from "../../Services/AuthService";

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

type FormAction =
  | {
      type: "UPDATE";
      field: keyof TaxReturnForm;
      value: string | boolean;
    }
  | { type: "RESET" }
  | { type: "SET_YEAR"; year: string };

function formReducer( state: TaxReturnForm, action: FormAction): TaxReturnForm {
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
      return initialForm;

    default:
      return state;
  }
}

export default function TaxReturnsDashboard() {

  // Get businessId from /dashboard/:businessId
  const navigate = useNavigate();
  const { businessId } = useParams<{ businessId: string }>();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Active");
  const [isAddTaxReturnOpen, setIsAddTaxReturnOpen] = useState(false);
  const [form, dispatch] = useReducer( formReducer, initialForm);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  console.log("Business ID from URL:", businessId);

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

  // Create Tax Return
 
const handleSave = async () => {

  // Validate Business ID
  if (!businessId) {
    setError("Business ID is missing. Please select a business.");
    return;
  }

  // Validate Tax Year
  if (!form.taxYear) {
    setError("Please select a tax year.");
    return;
  }

  // Convert tax year into YearId
  const yearId = Number(form.taxYear.split("-")[1]);

  if (!Number.isInteger(yearId)) {
    setError("Invalid tax year.");
    return;
  }

  const values: CreateTaxReturnRequest = {
    yearId,
    refNo: Number(form.refNo),
    description: form.description,
    isSA102: form.isSA102,
    isSA103S: form.isSA103S,
  };

  try {
    setIsSaving(true);
    setError("");

    // Save tax return in MongoDB
    const result = await createTaxReturn(businessId, values);
    console.log("Tax Return Created:", result);

    // Get newly created Return ID
    const returnId = result.data?.id ?? result.data?._id;

    if (!returnId) {
      throw new Error("Return ID was not received from the server.");
    }

    // Reset Form
    dispatch({ type: "RESET" });
    setIsAddTaxReturnOpen(false);

    // Navigate to SA100 Main Form
    navigate("/SA100", {
      state: {
        returnId,businessId,
      },
    });

  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Failed to create tax return.");

  } finally {
    setIsSaving(false);
  }
};

  // Cancel Tax Return
  const handleCancel = () => {
    dispatch({ type: "RESET" });
    setError("");
    setIsAddTaxReturnOpen(false);
  };

  return (
    <div>
      <div className="tax-toolbar">
        <Button appearance="subtle" icon={<AddRegular />} onClick={() => { setError(""); setIsAddTaxReturnOpen(true); }}>Tax Return</Button>

        {/* Tax Return Form Popup */}
        <Dialog
          open={isAddTaxReturnOpen}
          onOpenChange={(_, data) => {
            if (!isSaving && !data.open) {
              handleCancel();
            }
          }}
        >
          <DialogSurface style={{ width: 700, maxWidth: "90%", }}>
            <DialogBody>
              <DialogTitle>Add Tax Return</DialogTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 16, }}>

                {/* Tax Year & Ref No */}

               <div style={{ display: "flex", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <label>Tax Year</label>

                    <Dropdown
                      placeholder="Select"
                      value={form.taxYear}
                      selectedOptions={
                        form.taxYear ? [form.taxYear] : []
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

                  <div style={{ flex: 1 }}>
                    <label>Ref. No.</label>

                    <Input
                      value={form.refNo}
                      onChange={(_, data) =>
                        updateField("refNo", data.value)
                      }
                    />
                  </div>
                </div>

                {/* Description */}

                <div>
                  <label>Description</label>

                  <Input
                    value={form.description}
                    onChange={(_, data) =>
                      updateField("description", data.value)
                    }
                  />
                </div>

                <hr />

                {/* Import Previous Year */}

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

                {/* Sources Of Income */}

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
                      gridTemplateColumns: "1fr 1fr",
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

                {/* Error Message */}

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

        {/* Search & Status Filter */}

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
              setStatus(data.optionValue ?? "Active")
            }
          >
            <Option value="Active">Active</Option>
            <Option value="Draft">Draft</Option>
            <Option value="Submitted">Submitted</Option>
          </Dropdown>

        </div>

      </div>
    </div>
  );
}
