
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

interface SA102ReturnContextProp {
  clientId: string;
  returnId: string;
  sa102Return: any;
  getValue: (fieldName: string) => any;
  setValue: (fieldName: string, value: number) => Promise<void>;
  refreshSA102: () => void;
  refreshSA102Async: () => Promise<void>;
  isLoading: boolean;
}

interface SA102ReturnContextProviderProps {
  clientId: string;
  returnId: string;
  children: ReactNode;
}

const sa102ReturnContext = createContext<SA102ReturnContextProp | undefined>(undefined);

export const useSA102ReturnContext = () => {
  const context = useContext(sa102ReturnContext);

  if (!context) {
    throw new Error("useSA102ReturnContext must be used inside SA102ReturnContextProvider");
  }

  return context;
};

export const SA102ReturnContextProvider = ({
  clientId,
  returnId,
  children,
}: SA102ReturnContextProviderProps) => {
  const [sa102Return, setSA102Return] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

  const refreshSA102Async = useCallback(async () => {
    try {
      setIsLoading(true);

      const response = await fetch(
        `http://localhost:5042/api/${clientId}/GetSA102Data/${returnId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch SA102 data.");
      }

      const result = await response.json();

      const sa102 =
        result.data?.sa102 ??
        result.data?.SA102 ??
        result.sa102 ??
        result.SA102 ??
        [];

      setSA102Return(sa102);
    } catch (error) {
      console.error("Error fetching SA102 data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [clientId, returnId]);

  useEffect(() => {
    void refreshSA102Async();
  }, [refreshSA102Async]);

  const refreshSA102 = () => {
    void refreshSA102Async();
  };

  const getValue = (fieldName: string) => {
    return sa102Return?.[fieldName] ?? "";
  };

  const setValue = async (fieldName: string, value: number) => {
    // SA102 save API will be connected here.
  };

  return (
    <sa102ReturnContext.Provider
      value={{
        clientId,
        returnId,
        sa102Return,
        getValue,
        setValue,
        refreshSA102,
        refreshSA102Async,
        isLoading,
      }}
    >
      {children}
    </sa102ReturnContext.Provider>
  );
};
