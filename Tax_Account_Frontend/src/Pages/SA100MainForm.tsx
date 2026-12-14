
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { makeStyles } from "@fluentui/react-components";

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
});

interface SA100LocationState {
    returnId?: string;
    businessId?: string;
}

const SA100MainForm = () => {
    const styles = useStyles();

    const location = useLocation();

    const { returnId, businessId } =
        (location.state as SA100LocationState) || {};

    const [selectedMenu, setSelectedMenu] = useState(
        "interest-dividend"
    );

    const renderContent = () => {
        switch (selectedMenu) {
            case "interest-dividend":
                return (
                    <InterestDividendStatePension
                        clientId={businessId || ""}
                        returnId={returnId || ""}
                    />
                );

            case "miscellaneous-income":
                return <h2>Miscellaneous Incomes</h2>;

           case "tax-reliefs":
    return (
        <TaxReliefs
            clientId={businessId || ""}
            returnId={returnId || ""}
        />
    );

            case "child-benefit":
                return <h2>High Income Child Benefit Charge</h2>;

            case "finishing-return":
                return <h2>Finishing your Tax Return</h2>;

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
                onMenuSelect={setSelectedMenu}
            />

            <div className={styles.content}>
                {(!businessId || !returnId) ? (
                    <h3>
                        Business ID or Return ID is missing.
                        Please open this form from the selected business return.
                    </h3>
                ) : (
                    renderContent()
                )}
            </div>
        </div>
    );
};

export default SA100MainForm;
