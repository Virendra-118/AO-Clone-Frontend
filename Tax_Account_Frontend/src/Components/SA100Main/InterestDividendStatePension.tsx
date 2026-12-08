import { Formik, Form, Field } from "formik";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Button,
  Card,
  Input,
  Label,
  makeStyles,
  Text,
} from "@fluentui/react-components";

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

  submitButton: {
    width: "150px",
  },
});

const InterestDividendStatePension = () => {
  const styles = useStyles();

  return (
    <Formik
      initialValues={{
        ukTaxedInterest: "",
        ukUntaxedInterest: "",
        foreignInterest: "",
        dividendIncome: "",
        statePension: "",
      }}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      {() => (
        <Form className={styles.page}>
          <Text
            size={600}
            weight="semibold"
          >
            Interest, Dividend &
            State Pension
          </Text>

          <Accordion
            collapsible
            multiple
            defaultOpenItems={[
              "savings",
            ]}
          >
            {/* Savings Interest */}

            <AccordionItem value="savings">
              <AccordionHeader>
                Savings Interest Income
              </AccordionHeader>

              <AccordionPanel>
                <Card className={styles.card}>
                  <div
                    className={
                      styles.headerRow
                    }
                  >
                    <Text>
                      Description
                    </Text>
                    <Text>Box</Text>
                    <Text>Amount</Text>
                  </div>

                  <div
                    className={styles.row}
                  >
                    <Label>
                      UK Bank Interest
                      (Already Taxed)
                    </Label>

                    <Text>1</Text>

                    <Field name="ukTaxedInterest">
                      {({
                        field,
                      }: any) => (
                        <Input
                          {...field}
                        />
                      )}
                    </Field>
                  </div>

                  <div
                    className={styles.row}
                  >
                    <Label>
                      UK Bank Interest
                      (Untaxed)
                    </Label>

                    <Text>2</Text>

                    <Field name="ukUntaxedInterest">
                      {({
                        field,
                      }: any) => (
                        <Input
                          {...field}
                        />
                      )}
                    </Field>
                  </div>

                  <div
                    className={styles.row}
                  >
                    <Label>
                      Foreign Interest
                    </Label>

                    <Text>3</Text>

                    <Field name="foreignInterest">
                      {({
                        field,
                      }: any) => (
                        <Input
                          {...field}
                        />
                      )}
                    </Field>
                  </div>
                </Card>
              </AccordionPanel>
            </AccordionItem>

            {/* Dividends */}

            <AccordionItem value="dividends">
              <AccordionHeader>
                Dividends Income
              </AccordionHeader>

              <AccordionPanel>
                <Card className={styles.card}>
                  <div
                    className={styles.row}
                  >
                    <Label>
                      Dividends
                    </Label>

                    <Text>4</Text>

                    <Field name="dividendIncome">
                      {({
                        field,
                      }: any) => (
                        <Input
                          {...field}
                        />
                      )}
                    </Field>
                  </div>
                </Card>
              </AccordionPanel>
            </AccordionItem>

            {/* State Pension */}

            <AccordionItem value="statePension">
              <AccordionHeader>
                State Pensions and
                Benefits
              </AccordionHeader>

              <AccordionPanel>
                <Card className={styles.card}>
                  <div
                    className={styles.row}
                  >
                    <Label>
                      State Pension
                    </Label>

                    <Text>5</Text>

                    <Field name="statePension">
                      {({
                        field,
                      }: any) => (
                        <Input
                          {...field}
                        />
                      )}
                    </Field>
                  </div>
                </Card>
              </AccordionPanel>
            </AccordionItem>
          </Accordion>

          <Button
            appearance="primary"
            type="submit"
            className={
              styles.submitButton
            }
          >
            Save
          </Button>
        </Form>
      )}
    </Formik>
  );
};

export default InterestDividendStatePension;