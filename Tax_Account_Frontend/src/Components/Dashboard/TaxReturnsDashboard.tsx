// Pages/TaxReturnsDashboard.tsx

import { useState } from "react";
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
} from "@fluentui/react-components";

import {
  AddRegular,
  SearchRegular,
} from "@fluentui/react-icons";


export default function TaxReturnsDashboard() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Active");
  const [isAddTaxReturnOpen, setIsAddTaxReturnOpen] = useState(false);
  const [taxYear, setTaxYear] = useState("");

  return (
    <div>

      <div className="tax-toolbar">

        <Button
          appearance="subtle"
          icon={<AddRegular />}
          onClick={() => setIsAddTaxReturnOpen(true)}
        >
          Tax Return
        </Button>

        {/* tax return form popup */}

    <Dialog
  open={isAddTaxReturnOpen}
  onOpenChange={(_, data) =>
    setIsAddTaxReturnOpen(data.open)
  }
>
  <DialogSurface style={{ width: 700, maxWidth: "90%" }}>
    <DialogBody>
      <DialogTitle>Add Tax Return</DialogTitle>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          marginTop: 16,
        }}
      >
        {/* Tax Year & Ref No */}

        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <label>Tax Year</label>

            <Dropdown
  placeholder="Select"
  value={taxYear}
  selectedOptions={[taxYear]}
  onOptionSelect={(_, data) =>
    setTaxYear(data.optionValue ?? "")
  }
>
  <Option value="2026-27">2026-27</Option>
  <Option value="2025-26">2025-26</Option>
  <Option value="2024-25">2024-25</Option>
</Dropdown>
          </div>

          <div style={{ flex: 1 }}>
            <label>Ref. No.</label>

            <Input
              placeholder=""
              // disabled
            />
          </div>
        </div>

        {/* Description */}

        <div>
          <label>Description</label>

          <Input value={taxYear ? `Tax return for the year ${taxYear}` : ""} />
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
          <span>Import from previous year?</span>

          <Checkbox />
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
            <Checkbox label="Employment (SA102)" />
            <Checkbox label="Self Employment (SA103)" />
            <Checkbox label="Partnership (SA104)" />
            <Checkbox label="UK Property (SA105)" />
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
      </div>

      <DialogActions>
        <Button
          appearance="secondary"
          onClick={() =>
            setIsAddTaxReturnOpen(false)
          }
        >
          Cancel
        </Button>

        <Button appearance="primary">
          Save
        </Button>
      </DialogActions>
    </DialogBody>
  </DialogSurface>
</Dialog>
       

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

    </div>
  );
}