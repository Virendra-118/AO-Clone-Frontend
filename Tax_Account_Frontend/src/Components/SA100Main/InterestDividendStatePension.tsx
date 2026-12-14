
import { useState } from "react";
import { useFormik, useField, FormikProvider } from "formik";
import type { FocusEvent } from "react";

import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    Card,
    Input,
    Text,
    makeStyles,
} from "@fluentui/react-components";

import { saveSA100Field } from "../../Services/AuthService";

const useStyles = makeStyles({
    page: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
    },

    card: {
        padding: "16px",
    },

    row: {
        display: "grid",
        gridTemplateColumns: "1fr 100px 200px",
        gap: "16px",
        alignItems: "center",
        marginBottom: "12px",
    },

    headerRow: {
        display: "grid",
        gridTemplateColumns: "1fr 100px 200px",
        gap: "16px",
        fontWeight: "600",
        marginBottom: "16px",
    },

    status: {
        fontSize: "12px",
        marginTop: "4px",
    },
});

interface SA100InputItem {
    description: string;
    box: string;
    fieldName: string;
}

interface FormValues {
    ukTaxedInterest: string;
    ukUntaxedInterest: string;
    foreignInterest: string;
    dividendIncome: string;
    statePension: string;
}

interface SA100ListInputProps {
    items: SA100InputItem[];
    saveField: (
        fieldName: string,
        value: number
    ) => Promise<void>;
}

const savingsFields: SA100InputItem[] = [
    {
        description: "UK Bank Interest (Already Taxed)",
        box: "1",
        fieldName: "ukTaxedInterest",
    },
    {
        description: "UK Bank Interest (Untaxed)",
        box: "2",
        fieldName: "ukUntaxedInterest",
    },
    {
        description: "Foreign Interest",
        box: "3",
        fieldName: "foreignInterest",
    },
];

const dividendFields: SA100InputItem[] = [
    {
        description: "Dividends",
        box: "4",
        fieldName: "dividendIncome",
    },
];

const pensionFields: SA100InputItem[] = [
    {
        description: "State Pension",
        box: "5",
        fieldName: "statePension",
    },
];

// Reusable component for displaying input rows.
const SA100ListInput = ({
    items,
    saveField,
}: SA100ListInputProps) => {
    return (
        <>
            {items.map((item) => (
                <SA100InputRow
                    key={item.fieldName}
                    item={item}
                    saveField={saveField}
                />
            ))}
        </>
    );
};

interface SA100InputRowProps {
    item: SA100InputItem;
    saveField: (
        fieldName: string,
        value: number
    ) => Promise<void>;
}

// Individual input row.
const SA100InputRow = ({
    item,
    saveField,
}: SA100InputRowProps) => {
    const styles = useStyles();

    const [field, meta, helpers] = useField<string>(
        item.fieldName
    );

    const [status, setStatus] = useState("");

    const handleBlur = async (
        event: FocusEvent<HTMLInputElement>
    ) => {
        // Notify Formik that the field has been touched.
        field.onBlur(event);

        const value = field.value.trim();

        if (value === "") {
            return;
        }

        const amount = Number(value);

        if (!Number.isFinite(amount) || amount < 0) {
            setStatus("Enter a valid amount");
            return;
        }

        setStatus("Saving...");

        try {
            await saveField(item.fieldName, amount);
            setStatus("Saved");
        } catch (error) {
            console.error("Field save error:", error);
            setStatus("Error saving");
        }
    };

    return (
        <div className={styles.row}>
            <Text>{item.description}</Text>

            <Text>{item.box}</Text>

            <div>
                <Input
                    name={field.name}
                    type="number"
                    min={0}
                    step="0.01"
                    value={field.value}
                    onChange={(_, data) => {
                        helpers.setValue(data.value);
                        setStatus("");
                    }}
                    onBlur={handleBlur}
                    style={{ width: "100%" }}
                />

                {status && (
                    <Text className={styles.status}>
                        {status}
                    </Text>
                )}

                {meta.touched && meta.error && (
                    <Text className={styles.status}>
                        {meta.error}
                    </Text>
                )}
            </div>
        </div>
    );
};

interface InterestDividendStatePensionProps {
    clientId: string;
    returnId: string;
}

const InterestDividendStatePension = ({
    clientId,
    returnId,
}: InterestDividendStatePensionProps) => {
    const styles = useStyles();

    const formik = useFormik<FormValues>({
        initialValues: {
            ukTaxedInterest: "",
            ukUntaxedInterest: "",
            foreignInterest: "",
            dividendIncome: "",
            statePension: "",
        },

        onSubmit: () => {},
    });

const saveField = async (
    fieldName: string,
    value: number
) => {
    await saveSA100Field(
        clientId,
        returnId,
        "income",
        fieldName,
        value
    );
};

    return (
        <FormikProvider value={formik}>
            <div className={styles.page}>
                <Card className={styles.card}>
                    <Accordion multiple collapsible>

                        <AccordionItem value="savings">
                            <AccordionHeader>
                                Savings Interest Income
                            </AccordionHeader>

                            <AccordionPanel>
                                <div className={styles.headerRow}>
                                    <Text>Description</Text>
                                    <Text>Box</Text>
                                    <Text>Amount</Text>
                                </div>

                                <SA100ListInput
                                    items={savingsFields}
                                    saveField={saveField}
                                />
                            </AccordionPanel>
                        </AccordionItem>

                        <AccordionItem value="dividends">
                            <AccordionHeader>
                                Dividends Income
                            </AccordionHeader>

                            <AccordionPanel>
                                <div className={styles.headerRow}>
                                    <Text>Description</Text>
                                    <Text>Box</Text>
                                    <Text>Amount</Text>
                                </div>

                                <SA100ListInput
                                    items={dividendFields}
                                    saveField={saveField}
                                />
                            </AccordionPanel>
                        </AccordionItem>

                        <AccordionItem value="pension">
                            <AccordionHeader>
                                State Pensions and Benefits
                            </AccordionHeader>

                            <AccordionPanel>
                                <div className={styles.headerRow}>
                                    <Text>Description</Text>
                                    <Text>Box</Text>
                                    <Text>Amount</Text>
                                </div>

                                <SA100ListInput
                                    items={pensionFields}
                                    saveField={saveField}
                                />
                            </AccordionPanel>
                        </AccordionItem>

                    </Accordion>
                </Card>
            </div>
        </FormikProvider>
    );
};

export default InterestDividendStatePension;
