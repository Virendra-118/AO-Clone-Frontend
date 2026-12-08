import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Input,
} from "@fluentui/react-components";

const sections = [
  {
    key: "pensionSchemes",
    title: "Pension Schemes",
    rows: [
      {
        description: "Pension schemes - eligible for tax relief",
        box: "1",
      },
      {
        description: "Total of any 'one-off' payments in box 1",
        box: "1.1",
      },
      {
        description:
          "Pension or Annual Annuity Retirement benefit - where relief is not available",
        box: "2",
      },
      {
        description:
          "Pension contribution to employer scheme (not deducted from gross salary on payslip)",
        box: "3",
      },
      {
        description: "Overseas pension scheme contribution",
        box: "4",
      },
    ],
  },
  {
    key: "giftAid",
    title: "Gift Aid and Donations to Charities",
    rows: [
      {
        description:
          "Gift Aid payment made during the year 2026-27 (excluding the amount already reported in PAYE)",
        box: "5",
      },
      {
        description: "One-off payments included in above",
        box: "6",
      },
      {
        description:
          "Gift Aid payments made during the year for the previous tax year (2025-26)",
        box: "7",
      },
      {
        description:
          "Gift Aid payments made after 5 April 2027 but to be treated as if made in the current tax year (2026-27)",
        box: "8",
      },
      {
        description: "Value of shares or securities gifted to charity",
        box: "9",
      },
      {
        description: "Value of land and buildings gifted to charity",
        box: "10",
      },
    ],
  },
  {
    key: "blindPersonsAllowance",
    title: "Blind Person's Allowances",
    rows: [
      {
        description:
          "Registered as a blind person with Council or Local Authority",
        box: "13",
      },
      {
        description: "Local authority or register name",
        box: "14",
      },
      {
        description: "Transfer allowance to spouse/civil partner",
        box: "15",
      },
      {
        description: "Transfer received from spouse/civil partner",
        box: "16",
      },
    ],
  },
];

const TaxReliefs = () => {
  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <Accordion multiple collapsible>
        {sections.map((section) => (
          <AccordionItem key={section.key} value={section.key}>
            <AccordionHeader>{section.title}</AccordionHeader>

            <AccordionPanel>
              <div
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 140px",
                    padding: "10px 12px",
                    background: "#f5f6f8",
                    fontWeight: 600,
                    color: "#0f6cbd",
                  }}
                >
                  <div></div>
                  <div style={{ textAlign: "center" }}>Box</div>
                  <div style={{ textAlign: "center" }}>Amount</div>
                </div>

                {/* Rows */}
                {section.rows.map((row) => (
                  <div
                    key={row.box}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 80px 140px",
                      alignItems: "center",
                      padding: "10px 12px",
                      borderTop: "1px solid #ececec",
                      minHeight: "48px",
                    }}
                  >
                    <div>{row.description}</div>

                    <div
                      style={{
                        textAlign: "center",
                        color: "#0f6cbd",
                        fontWeight: 600,
                      }}
                    >
                      {row.box}
                    </div>

                    <Input
                      defaultValue="£0.00"
                      appearance="outline"
                    />
                  </div>
                ))}
              </div>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default TaxReliefs;