import { memo } from "react";
import SA100InputRow from "./SA100InputRow";

interface SA100ListInputProps {
  formName: SA100FieldValueTypes;
  items: SA100InputItem[];
}

const SA100ListInput = ({ formName, items }: SA100ListInputProps) => {
  return (
    <>
      {items.map((item) => (
        <SA100InputRow
          key={item.fieldName}
          formName={formName}
          item={item}
        />
      ))}
    </>
  );
};

export default memo(SA100ListInput);