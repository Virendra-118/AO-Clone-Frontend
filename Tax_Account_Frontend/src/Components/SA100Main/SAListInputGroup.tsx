// import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, Card, Input, makeStyles, Text } from '@fluentui/react-components';
// import { memo } from 'react';
// interface SAListInputGroupProps {
//     header: string;
//     items: SA100GroupItems[]
// }
// const useStyles = makeStyles({
//     page: {
//         display: "flex",
//         flexDirection: "column",
//         gap: "16px",
//     },
//     card: { padding: "16px" },
//     row: {
//         display: "grid",
//         gridTemplateColumns: "1fr 100px 200px",
//         gap: "16px",
//         alignItems: "center",
//         marginBottom: "12px",
//     },
//     headerRow: {
//         display: "grid",
//         gridTemplateColumns: "1fr 100px 200px",
//         gap: "16px",
//         fontWeight: "600",
//         marginBottom: "16px",
//     },
//     status: {
//         fontSize: "12px",
//         marginTop: "4px",
//     },
// });

// const SAListInputGroup = ({ header, items,formName }: SAListInputGroupProps) => {
//     const styles = useStyles();

//     return (
//         <div>
//             <div>
//                 {header}
//             </div>
//             <Card className={styles.card}>
//                 <Accordion multiple collapsible>
//                     {
//                         items.map((item, idx) =>
//                             <>
//                                 <AccordionItem value="savings">
//                                     <AccordionHeader>{item.header}</AccordionHeader>
//                                     <AccordionPanel>
//                                         <div className={styles.headerRow}>
//                                             <Text>{item.desc}</Text>
//                                             <Text>{item.box}</Text>
//                                             <Text>{item.amount}</Text>
//                                         </div>
//                                         <SA100ListInput formName={formName} items={item.items} />
//                                     </AccordionPanel>
//                                 </AccordionItem>
//                             </>
//                         )
//                     }
//                 </Accordion>
//             </Card>
//         </div>
//     );
// };
// interface SA100ListInputProps {
//     items: SA100InputItem[];
//     formName:string;
// }
// const SA100ListInput = ({ items, formName }: SA100ListInputProps) => (
//     <>
//         {items.map((item) => (
//             <SA100InputRow key={item.fieldName} item={item} />
//         ))}
//     </>
// );
// interface SA100InputRowProps{
//     item:SA100InputItem;
//     formName:string
// }
// const SA100InputRow = ({ item, formName }: SA100InputRowProps) => {
//     const styles = useStyles();

//     const handleBlur = async (event: FocusEvent<HTMLInputElement>) => {
//         field.onBlur(event);

//         const value = field.value.trim();

//         if (value === "") return;

//         const amount = Number(value);

//         if (!Number.isFinite(amount) || amount < 0) {
//             setStatus("Enter a valid amount");
//             return;
//         }

//         setStatus("Saving...");

//         try {
//             await saveField(item.fieldName, amount);
//             setStatus("Saved");
//         } catch (error) {
//             console.error("Field save error:", error);
//             setStatus("Error saving");
//         }
//     };

//     return (
//         <div className={styles.row}>
//             <Text>{item.description}</Text>
//             <Text>{item.box}</Text>

//             <div>
//                 <Input
//                     name={item.name}
//                     type="number"
//                     min={0}
//                     step="0.01"
//                     value={field.value ?? ""}
//                     onChange={(_, data) => {
//                         helpers.setValue(data.value);
//                         setStatus("");
//                     }}
//                     onBlur={handleBlur}
//                     style={{ width: "100%" }}
//                 />
//             </div>
//         </div>
//     );
// };

// export default memo(SAListInputGroup);





import { memo } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Card,
  Text,
  makeStyles,
} from "@fluentui/react-components";

import SA100ListInput from "./SA100ListInput";

const useStyles = makeStyles({
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  card: {
    padding: "16px",
  },
  header: {
    fontWeight: "600",
    marginBottom: "12px",
  },
  headerRow: {
    display: "grid",
    gridTemplateColumns: "1fr 100px 200px",
    gap: "16px",
    fontWeight: "600",
    marginBottom: "16px",
  },
});

const SAListInputGroup = ({
  header,
  items,
  formName,
}: SAListInputGroupProps) => {
  const styles = useStyles();

  return (
    <div className={styles.page}>
      <Text className={styles.header}>{header}</Text>

      <Card className={styles.card}>
        <Accordion multiple collapsible>
          {items.map((item) => (
            <AccordionItem key={item.header} value={item.header}>
              <AccordionHeader>{item.header}</AccordionHeader>

              <AccordionPanel>
                <div className={styles.headerRow}>
                  <Text>{item.desc}</Text>
                  <Text>{item.box}</Text>
                  <Text>{item.amount}</Text>
                </div>

                <SA100ListInput
                  formName={formName}
                  items={item.items}
                />
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Card>
    </div>
  );
};

export default memo(SAListInputGroup);
