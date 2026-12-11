import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layouts/Layout";
import Transfers from "./pages/Transfers";
import CreateTransfer from "./pages/CreateTransfer";
import TransferDetails from "./pages/TransferDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Transfers />} />
          <Route path="/transfers" element={<Transfers />} />
          <Route path="/transfers/new" element={<CreateTransfer />} />
          <Route path="/transfers/:id" element={<TransferDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
