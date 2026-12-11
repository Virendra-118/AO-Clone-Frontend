import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";

import Dashboard from "./Pages/Dashboard";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import SA100MainForm from "./Pages/SA100MainForm";


const App = () => {
  return (
    <FluentProvider theme={webLightTheme}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route
  path="/dashboard/:businessId"
  element={<Dashboard />}
/>
          <Route path="/SA100" element = {<SA100MainForm/>}/>
          
        </Routes>
      </BrowserRouter>
    </FluentProvider>
  );
};

export default App;