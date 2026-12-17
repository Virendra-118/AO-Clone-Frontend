
interface SA100InputItem {
  description: string;
  box: string;
  fieldName: string;
}

interface SA100GroupItems {
  header: string;
  box: string;
  amount: string;
  desc: string;
  items: SA100InputItem[];
}

interface SAListInputGroupProps {
  header: string;
  items: SA100GroupItems[];
  formName: SA100FieldValueTypes;
}

type SA100FieldValueTypes = "income" | "taxReliefs";
