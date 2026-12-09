// Pages/TaxReturnsDashboard.tsx

import { useState } from "react";
import {
  Button,
  Input,
  Dropdown,
  Option,
  Dialog,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogActions,
} from "@fluentui/react-components";

import {
  AddRegular,
  SearchRegular,
} from "@fluentui/react-icons";


export default function TaxReturnsDashboard() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Active");
  const [isAddTaxReturnOpen, setIsAddTaxReturnOpen] = useState(false);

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
  <DialogSurface>
    <DialogBody>
      <DialogTitle>
        Add Tax Return
      </DialogTitle>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginTop: "16px",
        }}
      >
        <Input
          placeholder="Tax Year"
        />

        <Input
          placeholder="Reference Number"
        />

        <Input placeholder="Tax return for the year Select"/>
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