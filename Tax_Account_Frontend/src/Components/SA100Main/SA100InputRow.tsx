
import { memo, useEffect, useState } from "react";
import { Input, Text, makeStyles } from "@fluentui/react-components";

import { useSA100ReturnContext } from "../../Context/SA100ReturnContext";

type SA100FieldValueTypes = "income" | "taxReliefs";

interface SA100InputRowProps {
  formName: SA100FieldValueTypes;
  item: SA100InputItem;
}

const useStyles = makeStyles({
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 100px 200px",
    gap: "16px",
    alignItems: "center",
    marginBottom: "12px",
  },
  input: {
    width: "100%",
  },
});

const SA100InputRow = ({ formName, item }: SA100InputRowProps) => {
  const styles = useStyles();
  const { sa100Return, getValue, setValue,refreshSA100 } = useSA100ReturnContext();

  const [inputValue, setInputValue] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const savedValue = getValue(item.fieldName, formName);
    setInputValue(savedValue === "" ? "" : String(savedValue));
  }, [sa100Return, item.fieldName, formName]);

  const handleBlur = async () => {
    if (inputValue.trim() === "") return;
    debugger;
    const amount = Number(inputValue);

    if (!Number.isFinite(amount) || amount < 0) return;

    try {
      setSaving(true);
      await setValue(item.fieldName, amount, formName);
    } catch (error) {
      console.error("Error saving SA100 field:", error);
    } finally {
      setSaving(false);
      refreshSA100()
    }
  };

  return (
    <div className={styles.row}>
      <Text>{item.description}</Text>
      <Text>{item.box}</Text>
      <Input
        className={styles.input}
        type="number"
        min={0}
        step="any"
        value={inputValue}
        onChange={(_, data) => setInputValue(data.value)}
        onBlur={handleBlur}
        placeholder="Enter amount"
        aria-label={item.description}
      />
      {saving && <Text size={200}>Saving...</Text>}
    </div>
  );
};

export default memo(SA100InputRow);
