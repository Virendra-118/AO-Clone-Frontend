// import {
//   Accordion,
//   AccordionHeader,
//   AccordionItem,
//   AccordionPanel,
//   makeStyles,
// } from "@fluentui/react-components";

// interface SA100SidebarProps {
//   selectedMenu: string;
//   onMenuSelect: (menuId: string) => void;
// }

// const useStyles = makeStyles({
//   sidebar: {
//     width: "300px",
//     borderRight: "1px solid #e5e5e5",
//     height: "100%",
//   },
//   menuItem: {
//     padding: "12px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #e5e5e5",
//     ":hover": {
//       backgroundColor: "#f5f5f5",
//     },
//   },
//   activeMenu: {
//     padding: "12px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #e5e5e5",
//     borderLeft: "3px solid #0f6cbd",
//     backgroundColor: "#eef6fc",
//     fontWeight: "600",
//   },
// });

// const SA100Sidebar = ({ selectedMenu, onMenuSelect }: SA100SidebarProps) => {
//   const styles = useStyles();

//   const menuItems = [
//     { id: "interest-dividend", title: "Interest, Dividend & State Pension" },
//     { id: "miscellaneous-income", title: "Miscellaneous Incomes" },
//     { id: "tax-reliefs", title: "Tax Reliefs" },
//     { id: "child-benefit", title: "High Income Child Benefit Charge" },
//     { id: "finishing-return", title: "Finishing your Tax Return" },
//   ];

//   return (
//     <div className={styles.sidebar}>
//       <Accordion collapsible defaultOpenItems={["sa100"]}>
//         <AccordionItem value="sa100">
//           <AccordionHeader>Main Form (SA100)</AccordionHeader>
//           <AccordionPanel>
//             {menuItems.map((item) => (
//               <div
//                 key={item.id}
//                 className={selectedMenu === item.id ? styles.activeMenu : styles.menuItem}
//                 onClick={() => onMenuSelect(item.id)}
//               >
//                 {item.title}
//               </div>
//             ))}
//           </AccordionPanel>
//         </AccordionItem>
//       </Accordion>

//       <div
//         className={selectedMenu === "sa110" ? styles.activeMenu : styles.menuItem}
//         onClick={() => onMenuSelect("sa110")}
//       >
//         Tax Calculation Summary (SA110)
//       </div>

//       <div
//         className={selectedMenu === "attachments" ? styles.activeMenu : styles.menuItem}
//         onClick={() => onMenuSelect("attachments")}
//       >
//         Any Other Information & Attachments
//       </div>
//     </div>
//   );
// };

// export default SA100Sidebar;



import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@fluentui/react-components";

interface SA100SidebarProps {
  selectedMenu: string;
  onMenuSelect: (menuId: string) => void;
  showSA102?: boolean;
}

const useStyles = makeStyles({
  sidebar: {
    width: "300px",
    borderRight: "1px solid #e5e5e5",
    height: "100%",
  },
  menuItem: {
    padding: "12px 16px",
    cursor: "pointer",
    borderBottom: "1px solid #e5e5e5",
    ":hover": {
      backgroundColor: "#f5f5f5",
    },
  },
  activeMenu: {
    padding: "12px 16px",
    cursor: "pointer",
    borderBottom: "1px solid #e5e5e5",
    borderLeft: "3px solid #0f6cbd",
    backgroundColor: "#eef6fc",
    fontWeight: "600",
  },
});

const SA100Sidebar = ({
  selectedMenu,
  onMenuSelect,
  showSA102 = false,
}: SA100SidebarProps) => {
  const styles = useStyles();

  const menuItems = [
    { id: "interest-dividend", title: "Interest, Dividend & State Pension" },
    { id: "miscellaneous-income", title: "Miscellaneous Incomes" },
    { id: "tax-reliefs", title: "Tax Reliefs" },
    { id: "child-benefit", title: "High Income Child Benefit Charge" },
    { id: "finishing-return", title: "Finishing your Tax Return" },
  ];

  return (
    <div className={styles.sidebar}>
      <Accordion collapsible defaultOpenItems={["sa100"]}>
        <AccordionItem value="sa100">
          <AccordionHeader>Main Form (SA100)</AccordionHeader>
          <AccordionPanel>
            {menuItems.map((item) => (
              <div
                key={item.id}
                className={
                  selectedMenu === item.id
                    ? styles.activeMenu
                    : styles.menuItem
                }
                onClick={() => onMenuSelect(item.id)}
              >
                {item.title}
              </div>
            ))}
          </AccordionPanel>
        </AccordionItem>
      </Accordion>

      {showSA102 && (
        <div
          className={
            selectedMenu === "sa102" ? styles.activeMenu : styles.menuItem
          }
          onClick={() => onMenuSelect("sa102")}
        >
          Employment (SA102)
        </div>
      )}

      <div
        className={selectedMenu === "sa110" ? styles.activeMenu : styles.menuItem}
        onClick={() => onMenuSelect("sa110")}
      >
        Tax Calculation Summary (SA110)
      </div>

      <div
        className={
          selectedMenu === "attachments" ? styles.activeMenu : styles.menuItem
        }
        onClick={() => onMenuSelect("attachments")}
      >
        Any Other Information & Attachments
      </div>
    </div>
  );
};

export default SA100Sidebar;
