
// import { useState } from "react";
// import { makeStyles } from "@fluentui/react-components";

// import SA100Sidebar from "../Components/SA100Main/SA100Sidebar";
// import InterestDividendStatePension from "../Components/SA100Main/InterestDividendStatePension";
// import TaxReliefs from "../Components/SA100Main/TaxReliefs";

// const useStyles = makeStyles({
//   container: {
//     display: "flex",
//     height: "100vh",
//     backgroundColor: "#fff",
//   },
//   content: {
//     flex: 1,
//     padding: "24px",
//     overflowY: "auto",
//   },
// });

// const SA100MainForm = () => {
//   const styles = useStyles();
//   const [selectedMenu, setSelectedMenu] = useState("interest-dividend");

//   const renderContent = () => {
//     switch (selectedMenu) {
//       case "interest-dividend":
//         return <InterestDividendStatePension />;

//       case "miscellaneous-income":
//         return <h2>Miscellaneous Incomes</h2>;

//       case "tax-reliefs":
//         return <TaxReliefs />;

//       case "child-benefit":
//         return <h2>High Income Child Benefit Charge</h2>;

//       case "finishing-return":
//         return <h2>Finishing your Tax Return</h2>;

//       case "sa110":
//         return <h2>Tax Calculation Summary (SA110)</h2>;

//       case "attachments":
//         return <h2>Any Other Information & Attachments</h2>;

//       default:
//         return <h2>Select a section</h2>;
//     }
//   };

//   return (
//     <div className={styles.container}>
//       <SA100Sidebar
//         selectedMenu={selectedMenu}
//         onMenuSelect={setSelectedMenu}
//       />

//       <div className={styles.content}>
//         {renderContent()}
//       </div>
//     </div>
//   );
// };

// export default SA100MainForm;




import { useState } from "react";
import {
  makeStyles,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Field,
  Input,
} from "@fluentui/react-components";

import SA100Sidebar from "../Components/SA100Main/SA100Sidebar";
import InterestDividendStatePension from "../Components/SA100Main/InterestDividendStatePension";
import TaxReliefs from "../Components/SA100Main/TaxReliefs";

const useStyles = makeStyles({
  container: {
    display: "flex",
    height: "100vh",
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    padding: "24px",
    overflowY: "auto",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
});

const SA100MainForm = () => {
  const styles = useStyles();

  const [selectedMenu, setSelectedMenu] = useState("interest-dividend");
  const [showSA102, setShowSA102] = useState(true);
  const [showEmploymentDialog, setShowEmploymentDialog] = useState(false);

  const [employerName, setEmployerName] = useState("");
  const [payeReference, setPayeReference] = useState("");

  const handleMenuSelect = (menuId: string) => {
    if (menuId === "sa102") {
      setShowEmploymentDialog(true);
      return;
    }

    setSelectedMenu(menuId);
  };

  const handleEmploymentSave = () => {
    if (!employerName.trim() || !payeReference.trim()) {
      return;
    }

    setShowEmploymentDialog(false);
    setSelectedMenu("sa102");
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case "interest-dividend":
        return <InterestDividendStatePension />;

      case "miscellaneous-income":
        return <h2>Miscellaneous Incomes</h2>;

      case "tax-reliefs":
        return <TaxReliefs />;

      case "child-benefit":
        return <h2>High Income Child Benefit Charge</h2>;

      case "finishing-return":
        return <h2>Finishing your Tax Return</h2>;

      case "sa102":
        return <h2>Employment (SA102)</h2>;

      case "sa110":
        return <h2>Tax Calculation Summary (SA110)</h2>;

      case "attachments":
        return <h2>Any Other Information & Attachments</h2>;

      default:
        return <h2>Select a section</h2>;
    }
  };

  return (
    <div className={styles.container}>
      <SA100Sidebar
        selectedMenu={selectedMenu}
        onMenuSelect={handleMenuSelect}
        showSA102={showSA102}
      />

      <div className={styles.content}>
        {renderContent()}
      </div>

      <Dialog
        open={showEmploymentDialog}
        onOpenChange={(_, data) => setShowEmploymentDialog(data.open)}
      >
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Employment Details (SA102)</DialogTitle>

            <DialogContent>
              <div className={styles.form}>
                <Field label="Employer Name" required>
                  <Input
                    value={employerName}
                    onChange={(_, data) => setEmployerName(data.value)}
                    placeholder="Enter employer name"
                  />
                </Field>

                <Field label="PAYE Reference" required>
                  <Input
                    value={payeReference}
                    onChange={(_, data) => setPayeReference(data.value)}
                    placeholder="Enter PAYE reference"
                  />
                </Field>
              </div>
            </DialogContent>

            <DialogActions>
              <Button
                appearance="secondary"
                onClick={() => setShowEmploymentDialog(false)}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                disabled={!employerName.trim() || !payeReference.trim()}
                onClick={handleEmploymentSave}
              >
                Save
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
};

export default SA100MainForm;
