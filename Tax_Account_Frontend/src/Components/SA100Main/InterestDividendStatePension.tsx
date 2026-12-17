// import { useState, useEffect } from "react";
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



// interface SA100InputItem {
//   description: string;
//   box: string;
//   fieldName: string;
// }

// interface FormValues {
//   box1: string;
//   box_1: string;
//   box3: string;
//   box4: string;
//   box4_1: string;
// }

// interface SA100ListInputProps {
//   items: SA100InputItem[];
//   saveField: (fieldName: string, value: number) => Promise<void>;
// }

// const savingsFields: SA100InputItem[] = [
//   { description: "UK Bank Interest (Already Taxed)", box: "1", fieldName: "income.box1" },
//   { description: "UK Bank Interest (Untaxed)", box: "2", fieldName: "income.box_1" },
//   { description: "Foreign Interest", box: "3", fieldName: "income.box3" },
// ];

// const dividendFields: SA100InputItem[] = [
//   { description: "Dividends", box: "4", fieldName: "income.box4" },
// ];

// const pensionFields: SA100InputItem[] = [
//   { description: "State Pension", box: "5", fieldName: "income.box4_1" },
// ];




// interface InterestDividendbox4_1Props {
//   clientId: string;
//   returnId: string;
// }

// const InterestDividendbox4_1 = ({
//   clientId,
//   returnId,
// }: InterestDividendbox4_1Props) => {
//   const styles = useStyles();

//   const formik = useFormik<FormValues>({
//     initialValues: {
//       box1: "",
//       box_1: "",
//       box3: "",
//       box4: "",
//       box4_1: "",
//     },
//     onSubmit: () => {},
//   });

//   // Load previously saved data from MongoDB.
//   useEffect(() => {
//     const loadIncomeData = async () => {
//       try {
//         const response = await fetch(
//           `http://localhost:5042/api/${clientId}/GetMainFormData/${returnId}`
//         );
//         debugger;
//         if (!response.ok) {
//           throw new Error("Unable to load saved income data");
//         }

//         const result = await response.json();
//         const sa100 = result.data?.sa100 ?? result.data?.SA100 ?? result.data;
//         const income = sa100?.income ?? sa100?.Income;

//         console.log("Loaded SA100 income:", income);

//         if (!income) return;
//         let x = {
//           box1: String(income.box1 ?? income.Box1 ?? ""),
//           box_1: String(income.box_1 ?? income.Box_1 ?? ""),
//           box3: String(income.box3 ?? income.Box3 ?? ""),
//           box4: String(income.box4 ?? income.Box4 ?? ""),
//           box4_1: String(income.box4_1 ?? income.Box4_1 ?? ""),
//         }
//         formik.setValues(x, false);
//       } catch (error) {
//         console.error("Income data loading error:", error);
//       }
//     };

//     loadIncomeData();
//   }, [clientId, returnId]);

//   // Save updated amount to MongoDB.
//   const saveField = async (fieldName: string, value: number) => {
//     await saveSA100Field(clientId, returnId, fieldName, value);
//   };

//   return (
//     <FormikProvider value={formik}>
//       <div className={styles.page}>
//         <Card className={styles.card}>
//           <Accordion multiple collapsible>
            

//             <AccordionItem value="dividends">
//               <AccordionHeader>Dividends Income</AccordionHeader>
//               <AccordionPanel>
//                 <div className={styles.headerRow}>
//                   <Text>Description</Text>
//                   <Text>Box</Text>
//                   <Text>Amount</Text>
//                 </div>
//                 <SA100ListInput items={dividendFields} saveField={saveField} />
//               </AccordionPanel>
//             </AccordionItem>

//             <AccordionItem value="pension">
//               <AccordionHeader>State Pensions and Benefits</AccordionHeader>
//               <AccordionPanel>
//                 <div className={styles.headerRow}>
//                   <Text>Description</Text>
//                   <Text>Box</Text>
//                   <Text>Amount</Text>
//                 </div>
//                 <SA100ListInput items={pensionFields} saveField={saveField} />
//               </AccordionPanel>
//             </AccordionItem>
//           </Accordion>
//         </Card>
//       </div>
//     </FormikProvider>
//   );
// };

// export default InterestDividendbox4_1;



import { Spinner } from "@fluentui/react-components";
import { useSA100ReturnContext } from "../../Context/SA100ReturnContext";
import SAListInputGroup from "./SAListInputGroup";
import { useEffect } from "react";

const interestDividendItems: SA100GroupItems[] = [
  {
    header: "Interest Income",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "UK Bank Interest (Already Taxed)",
        box: "1",
        fieldName: "box1",
      },
      {
        description: "UK Bank Interest (Untaxed)",
        box: "2",
        fieldName: "box_1",
      },
      {
        description: "Foreign Interest",
        box: "3",
        fieldName: "box3",
      },
    ],
  },
  {
    header: "Dividends Income",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Dividends",
        box: "4",
        fieldName: "box4",
      },
    ],
  },
  {
    header: "State Pensions and Benefits",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "State Pension",
        box: "5",
        fieldName: "box4_1",
      },
    ],
  },
];

const InterestDividendStatePension = () => {
  const {isLoading} = useSA100ReturnContext();
  useEffect(()=>{
    console.log("isLoading",isLoading)
  },[isLoading])
  return (
    <>
    {isLoading && <Spinner style={{width:"100%" , height :"100%", zIndex : 1000}} size="large" label="Loading..."/> }
    <SAListInputGroup
      header="Interest, Dividends and State Pension"
      items={interestDividendItems}
      formName="income"
    />
    </>
  );
};

export default InterestDividendStatePension;