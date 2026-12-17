
// import { useState } from "react";
// import { useFormik, useField, FormikProvider } from "formik";
// import type { FocusEvent } from "react";
// import {
//   Accordion,
//   AccordionHeader,
//   AccordionItem,
//   AccordionPanel,
//   Card,
//   Input,
//   Text,
//   makeStyles,
// } from "@fluentui/react-components";
// import { saveSA100Field } from "../../Services/AuthService";

// const useStyles = makeStyles({
//   page: {
//     padding: "20px",
//     maxWidth: "1000px",
//     margin: "0 auto",
//   },
//   card: { padding: "16px" },
//   row: {
//     display: "grid",
//     gridTemplateColumns: "1fr 80px 140px",
//     gap: "16px",
//     alignItems: "center",
//     padding: "10px 12px",
//     borderTop: "1px solid #ececec",
//     minHeight: "48px",
//   },
//   header: {
//     display: "grid",
//     gridTemplateColumns: "1fr 80px 140px",
//     gap: "16px",
//     padding: "10px 12px",
//     backgroundColor: "#f5f6f8",
//     fontWeight: "600",
//     color: "#0f6cbd",
//   },
//   status: {
//     fontSize: "12px",
//     marginTop: "4px",
//   },
// });

// interface TaxReliefRow {
//   description: string;
//   box: string;
//   fieldName: string;
// }

// interface FormValues {
//   Box1: string;
//   Box1_1: string;
//   Box2: string;
//   Box3: string;
//   Box4: string;
//   Box5: string;
//   Box6: string;
//   Box7: string;
//   Box13: string;
// }

// interface TaxReliefsProps {
//   clientId: string;
//   returnId: string;
// }

// const sections: {
//   key: string;
//   title: string;
//   rows: TaxReliefRow[];
// }[] = [
//   {
//     key: "pensionSchemes",
//     title: "Pension Schemes",
//     rows: [
//       { description: "Pension schemes - eligible for tax relief", box: "1", fieldName: "Box1" },
//       { description: "Total of any 'one-off' payments in box 1", box: "1.1", fieldName: "Box1_1" },
//       {
//         description: "Pension or Annual Annuity Retirement benefit - where relief is not available",
//         box: "2",
//         fieldName: "Box2",
//       },
//       {
//         description: "Pension contribution to employer scheme (not deducted from gross salary on payslip)",
//         box: "3",
//         fieldName: "Box3",
//       },
//       { description: "Overseas pension scheme contribution", box: "4", fieldName: "Box4" },
//     ],
//   },
//   {
//     key: "giftAid",
//     title: "Gift Aid and Donations to Charities",
//     rows: [
//       { description: "Gift Aid payment made during the year", box: "5", fieldName: "Box5" },
//       { description: "One-off payments included above", box: "6", fieldName: "Box6" },
//       {
//         description: "Gift Aid payments made during the previous tax year",
//         box: "7",
//         fieldName: "Box7",
//       },
//     ],
//   },
//   {
//     key: "blindPersonsAllowance",
//     title: "Blind Person's Allowances",
//     rows: [
//       {
//         description: "Registered as a blind person with Council or Local Authority",
//         box: "13",
//         fieldName: "Box13",
//       },
//     ],
//   },
// ];

// interface InputRowProps {
//   row: TaxReliefRow;
//   saveField: (fieldName: string, value: number) => Promise<void>;
// }

// const TaxReliefInputRow = ({ row, saveField }: InputRowProps) => {
//   const styles = useStyles();
//   const [field, meta, helpers] = useField<string>(row.fieldName);
//   const [status, setStatus] = useState("");

//   const handleBlur = async (event: FocusEvent<HTMLInputElement>) => {
//     field.onBlur(event);

//     const value = field.value.trim();

//     if (value === "") {
//       return;
//     }

//     const amount = Number(value);

//     if (!Number.isFinite(amount) || amount < 0) {
//       setStatus("Enter a valid amount");
//       return;
//     }

//     setStatus("Saving...");

//     try {
//       await saveField(row.fieldName, amount);
//       setStatus("Saved");
//     } catch (error) {
//       console.error("Tax relief save error:", error);
//       setStatus("Error saving");
//     }
//   };

//   return (
//     <div className={styles.row}>
//       <Text>{row.description}</Text>
//       <Text style={{ textAlign: "center" }}>{row.box}</Text>

//       <div>
//         <Input
//           name={field.name}
//           type="number"
//           min={0}
//           step="0.01"
//           value={field.value}
//           onChange={(_, data) => {
//             helpers.setValue(data.value);
//             setStatus("");
//           }}
//           onBlur={handleBlur}
//           style={{ width: "100%" }}
//         />

//         {status && <Text className={styles.status}>{status}</Text>}
//         {meta.touched && meta.error && (
//           <Text className={styles.status}>{meta.error}</Text>
//         )}
//       </div>
//     </div>
//   );
// };

// interface TaxReliefListProps {
//   rows: TaxReliefRow[];
//   saveField: (fieldName: string, value: number) => Promise<void>;
// }

// const TaxReliefList = ({ rows, saveField }: TaxReliefListProps) => {
//   const styles = useStyles();

//   return (
//     <>
//       <div className={styles.header}>
//         <Text>Description</Text>
//         <Text style={{ textAlign: "center" }}>Box</Text>
//         <Text style={{ textAlign: "center" }}>Amount</Text>
//       </div>

//       {rows.map((row) => (
//         <TaxReliefInputRow key={row.fieldName} row={row} saveField={saveField} />
//       ))}
//     </>
//   );
// };

// const TaxReliefs = ({ clientId, returnId }: TaxReliefsProps) => {
//   const styles = useStyles();

//   const formik = useFormik<FormValues>({
//     initialValues: {
//       Box1: "",
//       Box1_1: "",
//       Box2: "",
//       Box3: "",
//       Box4: "",
//       Box5: "",
//       Box6: "",
//       Box7: "",
//       Box13: "",
//     },
//     onSubmit: () => {},
//   });

//   const saveField = async (fieldName: string, value: number) => {
//     await saveSA100Field(clientId, returnId, "taxReliefs", fieldName, value);
//   };

//   return (
//     <FormikProvider value={formik}>
//       <div className={styles.page}>
//         <Card className={styles.card}>
//           <Accordion multiple collapsible>
//             {sections.map((section) => (
//               <AccordionItem key={section.key} value={section.key}>
//                 <AccordionHeader>{section.title}</AccordionHeader>
//                 <AccordionPanel>
//                   <TaxReliefList rows={section.rows} saveField={saveField} />
//                 </AccordionPanel>
//               </AccordionItem>
//             ))}
//           </Accordion>
//         </Card>
//       </div>
//     </FormikProvider>
//   );
// };

// export default TaxReliefs;



import SAListInputGroup from "./SAListInputGroup";

const taxReliefItems: SA100GroupItems[] = [
  {
    header: "Pension Schemes",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Pension schemes - eligible for tax relief",
        box: "1",
        fieldName: "box1",
      },
      {
        description: "Total of any 'one-off' payments in box 1",
        box: "1.1",
        fieldName: "box1_1",
      },
      {
        description: "Pension or Annual Annuity Retirement benefit - where relief is not available",
        box: "2",
        fieldName: "box2",
      },
      {
        description: "Pension contribution to employer scheme (not deducted from gross salary on payslip)",
        box: "3",
        fieldName: "box3",
      },
      {
        description: "Overseas pension scheme contribution",
        box: "4",
        fieldName: "box4",
      },
    ],
  },
  {
    header: "Gift Aid and Donations to Charities",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Gift Aid payment made during the year",
        box: "5",
        fieldName: "box5",
      },
      {
        description: "One-off payments included above",
        box: "6",
        fieldName: "box6",
      },
      {
        description: "Gift Aid payments made during the previous tax year",
        box: "7",
        fieldName: "box7",
      },
    ],
  },
  {
    header: "Blind Person's Allowances",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Registered as a blind person with Council or Local Authority",
        box: "13",
        fieldName: "box13",
      },
    ],
  },
];

const TaxReliefs = () => {
  return (
    <SAListInputGroup
      header="Tax Reliefs"
      items={taxReliefItems}
      formName="taxReliefs"
    />
  );
};

export default TaxReliefs;
