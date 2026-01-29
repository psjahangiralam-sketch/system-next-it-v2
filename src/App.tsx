import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { ActivityLog } from "./screens/ActivityLog";
import { Billing } from "./screens/Billing";
import { AdminControl } from "./screens/AdminControl";
import { BusinessReport } from "./screens/BusinessReport";
import { Expenses } from "./screens/Expenses";
import { Settings } from "./screens/Settings";
import { Catalog } from "./screens/Catalog";
import { CatalogUpload } from "./screens/CatalogUpload";
import { Customization } from "./screens/Customization";
import { Customers } from "./screens/Customers";
import { Inventory } from "./screens/Inventory";
import { Orders } from "./screens/Orders";
import { Products } from "./screens/Products";
import { ProductUpload } from "./screens/ProductUpload";
import { Wireframe } from "./screens/Wireframe/Wireframe";

export const App = (): JSX.Element => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Wireframe />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<Products />} />
          <Route path="products/upload" element={<ProductUpload />} />
          <Route path="catalog" element={<Catalog />} />
          <Route path="catalog/upload" element={<CatalogUpload />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customization" element={<Customization />} />
          <Route path="business-report" element={<BusinessReport />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="settings" element={<Settings />} />
          <Route path="admin-control" element={<AdminControl />} />
          <Route path="activity-log" element={<ActivityLog />} />
          <Route path="billing" element={<Billing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
