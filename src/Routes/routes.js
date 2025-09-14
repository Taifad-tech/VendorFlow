// import { lazy } from "react";

// Lazy load all components for code splitting with chunk names
// const Dashboard = lazy(() => import(/* webpackChunkName: "dashboard" */ "../Pages/Dashboard"));

// Import Authentication pages
// const Login = lazy(() => import(/* webpackChunkName: "auth" */ "../Pages/Authentication/Login"));
// const ForgetPasswordPage = lazy(() => import(/* webpackChunkName: "auth" */ "../Pages/Authentication/ForgetPassword"));
// const Logout = lazy(() => import(/* webpackChunkName: "auth" */ "../Pages/Authentication/Logout"));
// const Register = lazy(() => import(/* webpackChunkName: "auth" */ "../Pages/Authentication/Register"));
// const UserProfile = lazy(() => import(/* webpackChunkName: "auth" */ "../Pages/Authentication/user-profile"));

// // Import Authentication Inner Pages
// const Login1 = lazy(() => import(/* webpackChunkName: "auth-inner" */ "../Pages/AuthenticationPages/Login"));
// const Register1 = lazy(() => import(/* webpackChunkName: "auth-inner" */ "../Pages/AuthenticationPages/Register"));
// const RecoverPassword = lazy(() => import(/* webpackChunkName: "auth-inner" */ "../Pages/AuthenticationPages/RecoverPassword"));
// const LockScreen = lazy(() => import(/* webpackChunkName: "auth-inner" */ "../Pages/AuthenticationPages/LockScreen"));

// const Error404 = lazy(() => import(/* webpackChunkName: "utility" */ "../Pages/Utility/Error404-Page"));
// const Error500 = lazy(() => import(/* webpackChunkName: "utility" */ "../Pages/Utility/Error500-Page"));

// // Import Forms
// const FormEditors = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormEditors"));
// const FormUpload = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormUpload"));
// const FormMask = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormMask"));
// const FormElements = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormElements"));
// const FormAdvanced = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormAdvanced"));
// const FormValidations = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormValidations"));
// const FormWizard = lazy(() => import(/* webpackChunkName: "forms" */ "../Pages/Forms/FormWizard"));

// // Import Tables
// const BasicTable = lazy(() => import(/* webpackChunkName: "tables" */ "../Pages/Tables/BasicTable.js"));
// const ListJs = lazy(() => import(/* webpackChunkName: "tables" */ "../Pages/Tables/ListTables/ListTables"));
// const DataTable = lazy(() => import(/* webpackChunkName: "tables" */ "../Pages/Tables/DataTables/DataTables"));

// // Import Charts
// const ApexCharts = lazy(() => import(/* webpackChunkName: "charts" */ "../Pages/Charts/ApexCharts"));
// const ChartJs = lazy(() => import(/* webpackChunkName: "charts" */ "../Pages/Charts/ChartjsCharts"));
// const Sparklinechart = lazy(() => import(/* webpackChunkName: "charts" */ "../Pages/Charts/SparklineCharts"));
// const FloatChart = lazy(() => import(/* webpackChunkName: "charts" */ "../Pages/Charts/FloatCharts"));
// const JknobCharts = lazy(() => import(/* webpackChunkName: "charts" */ "../Pages/Charts/JqueryKnobCharts"));

// // Import Business Components
// const CreateVendor = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/Vendors/CreateVendor.js"));
// const VendorList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/Vendors/VendorList.js"));
// const CreateCategory = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/Category/Category.js"));
// const CategoryList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/Category/CategoryList.js"));
// const CreateSupplier = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/VendorSupplier/CreateSupplier.js"));
// const SupplierList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/VendorSupplier/SupplierList.js"));
// const AddProduct = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/Product/AddProduct.js"));
// const ProductList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/Product/ProductList.js"));
// const CreateSupplierProduct = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/SupplierProducts/CreateSupplierProducts.js"));
// const SupplierProductList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/SupplierProducts/SupplierProductList.js"));
// const CreateSalesOrder = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/SalesOrder/CreateSalesOrder.js"));
// const SaleOrderList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/SalesOrder/SalesOrderList.js"));
// const CreatePurchaseOrder = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/PurchaseOrder/CreatePurchaseOrder.js"));
// const PurchaseOrderList = lazy(() => import(/* webpackChunkName: "business" */ "../Pages/PurchaseOrder/PurchaseOrderList.js"));



// Import Authentication pages

// import ForgetPasswordPage from "../Pages/Authentication/ForgetPassword";
// import Logout from "../Pages/Authentication/Logout";

// Import Authentication Inner Pages
// import Login1 from "../Pages/AuthenticationPages/Login";
// import Register1 from "../Pages/AuthenticationPages/Register";
// import RecoverPassword from "../Pages/AuthenticationPages/RecoverPassword";
// import LockScreen from "../Pages/AuthenticationPages/LockScreen";

// import Error500 from "../Pages/Utility/Error500-Page";

// Import Forms
// import FormEditors from "../Pages/Forms/FormEditors";
// import FormUpload from "../Pages/Forms/FormUpload";
// import FormMask from "../Pages/Forms/FormMask";
// import FormElements from "../Pages/Forms/FormElements";
// import FormAdvanced from "../Pages/Forms/FormAdvanced";
// import FormValidations from "../Pages/Forms/FormValidations";
// import FormWizard from "../Pages/Forms/FormWizard";

// Import Tables
// import BasicTable from "../Pages/Tables/BasicTable.js";
// import ListJs from "../Pages/Tables/ListTables/ListTables";
// import DataTable from "../Pages/Tables/DataTables/DataTables";


// Import Charts
// import ApexCharts from "../Pages/Charts/ApexCharts";
// import ChartJs from "../Pages/Charts/ChartjsCharts";
// import Sparklinechart from "../Pages/Charts/SparklineCharts";
// import FloatChart from "../Pages/Charts/FloatCharts";
// import JknobCharts from "../Pages/Charts/JqueryKnobCharts";

import { Navigate } from "react-router-dom";
import Dashboard from "../Pages/Dashboard";

import Login from "../Pages/Authentication/Login";
import Register from "../Pages/Authentication/Register";
import UserProfile from "../Pages/Authentication/user-profile";
import Error404 from "../Pages/Utility/Error404-Page";

// import CreateVendor from "../Pages/Vendors/CreateVendor.js";
import CreateCategory from "../Pages/Category/Category.js";
import CategoryList from "../Pages/Category/CategoryList.js";
import CreateSupplier from "../Pages/VendorSupplier/CreateSupplier.js";
import SupplierList from "../Pages/VendorSupplier/SupplierList.js";
import AddProduct from "../Pages/Product/AddProduct.js";
import ProductList from "../Pages/Product/ProductList.js";
import CreateSupplierProduct from "../Pages/SupplierProducts/CreateSupplierProducts.js";
import SupplierProductList from "../Pages/SupplierProducts/SupplierProductList.js";
import CreateSalesOrder from "../Pages/SalesOrder/CreateSalesOrder.js";
import SaleOrderList from "../Pages/SalesOrder/SalesOrderList.js";
import CreatePurchaseOrder from "../Pages/PurchaseOrder/CreatePurchaseOrder.js";
import PurchaseOrderList from "../Pages/PurchaseOrder/PurchaseOrderList.js";
import StockSummary from "../Pages/Stock/StockSummary.js";
import SoldHistory from "../Pages/Stock/SoldHistory.js";
import Purchase from "../Pages/Stock/Purchase.js";
import Verification from "../Pages/Authentication/Verification.js";
import Onboard from "../Pages/Onboard/Onboard.js";
import VendorList from "../Pages/Admin/Vendors/VendorList.js";
import Payments from "../Pages/Payment/Payments.js";
import Active from "../Pages/Active/Active.js";
import VendorDetailPage from "../Pages/Admin/Vendors/VendorDetailPage.js";
import Errors from "../Pages/Admin/Errors/Errors.js";
import Forecasting from "../Pages/Forecasting/Forecasting.js";

const authProtectedRoutes = [
  //dashboard
  { path: "/dashboard", component: <Dashboard />, roles: ["admin", "vendor"]},

  // Profile
  { path: "/userprofile", component: <UserProfile /> },

  // Forms pages
  // { path: "/form-elements", component: <FormElements /> },
  // { path: "/form-validation", component: <FormValidations /> },
  // { path: "/form-advanced", component: <FormAdvanced /> },
  // { path: "/form-editor", component: <FormEditors /> },
  // { path: "/form-uploads", component: <FormUpload /> },
  // { path: "/form-wizard", component: <FormWizard /> },
  // { path: "/form-mask", component: <FormMask /> },

  // Tables pages
  // { path: "/tables-basic", component: <BasicTable /> },
  // { path: "/tables-listjs", component: <ListJs /> },
  // { path: "/table-datatables", component: <DataTable /> },

  // Charts Pages
  // { path: "/chart-apexcharts", component: <ApexCharts /> },
  // { path: "/chart-chartjscharts", component: <ChartJs /> },
  // { path: "/chart-floatcharts", component: <FloatChart /> },
  // { path: "/chart-jknobcharts", component: <JknobCharts /> },
  // { path: "/chart-sparklinecharts", component: <Sparklinechart /> },

  // category
  { path: "/create-category", component: <CreateCategory />, roles: ["vendor"] },
  { path: "/update-category/:id", component: <CreateCategory />, roles: ["vendor"] },
  { path: "/category-list", component: <CategoryList />, roles: ["vendor"] },

  // supllier
  { path: "/create-supplier", component: <CreateSupplier />, roles: ["vendor"] },
  { path: "/update-supplier/:id", component: <CreateSupplier />, roles: ["vendor"] },
  { path: "/supplier-list", component: <SupplierList />, roles: ["vendor"] },

  // product
  { path: "/add-product", component: <AddProduct />, roles: ["vendor"] },
  { path: "/update-product/:id", component: <AddProduct />, roles: ["vendor"] },
  { path: "/product-list", component: <ProductList />, roles: ["vendor"] },

  // supplier product
  { path: "/create-supplier-products", component: <CreateSupplierProduct />, roles: ["vendor"] },
  { path: "/update-supplier-products/:id", component: <CreateSupplierProduct />, roles: ["vendor"] },
  { path: "/supplier-products-list", component: <SupplierProductList />, roles: ["vendor"] },

    // supplier product
  { path: "/create-sale-order", component: <CreateSalesOrder />, roles: ["vendor"] },
  { path: "/update-sale-order/:id", component: <CreateSalesOrder />, roles: ["vendor"] },
  { path: "/sale-order-list", component: <SaleOrderList />, roles: ["vendor"] },

  // purchase Order 
  { path: "/create-purchase-order", component: <CreatePurchaseOrder />, roles: ["vendor"] },
  { path: "/update-purchase-order/:id", component: <CreatePurchaseOrder />, roles: ["vendor"] },
  { path: "/purchase-order-list", component: <PurchaseOrderList />, roles: ["vendor"] },

  // stock
  { path: "/stock-summary", component: <StockSummary />, roles: ["vendor"] },
  { path: "/sold-history", component: <SoldHistory/>, roles: ["vendor"] },
  { path: "/purchase", component: <Purchase />, roles: ["vendor"] },

  // onboarding
  { path: "/onboard", component: <Onboard/>, roles: ["onBoarding"] },

  // payments
  { path: "/payments", component: <Payments/>, roles: ["vendor"] },
  { path: "/subscription/success", component: <Payments/>, roles: ["vendor"] },
  { path: "/subscription/cancel", component: <Payments/>, roles: ["vendor"] },
  
  // Forecasting
  { path: "/forcasting", component: <Forecasting/>, roles: ["admin","vendor"]},

  // admin vendor list
  { path: "/vendor-list", component: <VendorList/>, roles: ["admin"] },
  { path: "/vendor-list/:id", component: <VendorDetailPage/>, roles: ["admin"] },

  // admin logs
  { path: "/errors", component: <Errors/>, roles: ["admin"] },  
  
  // In active
  { path: "/inactive", component: <Active/>, roles: [""] },

  // { path: "/create-vendor", component: <CreateVendor /> },
  // { path: "/create-vendor/:id", component: <CreateVendor /> },
  // { path: "/purchase-order", component: <AdminPurchaseOrderList /> },
  // { path: "/sales-order", component: <AdminSalesOrderList /> },
  // { path: "/inventory", component: <InventoryList /> },
    
  // this route should be at the end of all other routes
  // eslint-disable-next-line react/display-name
  {
    path: "/",
    exact: true,
    component: <Navigate to="/dashboard" />,
  },
];

const publicRoutes = [

  // Authentication Page
  { path: "/login", component: <Login /> },
  { path: "/register", component: <Register /> },
  { path: "/verification", component: <Verification/> },
  // { path: "/forgot-password", component: <ForgetPasswordPage /> },
  // { path: "/logout", component: <Logout /> },

  // Authentication Inner Pages
  // { path: "/auth-login", component: <Login1 /> },
  // { path: "/auth-register", component: <Register1 /> },
  // { path: "/auth-recoverpw", component: <RecoverPassword /> },
  // { path: "/auth-lock-screen", component: <LockScreen /> },

  // Utility Pages
  { path: "*", component: <Error404 /> },
  // { path: "/pages-500", component: <Error500 /> },
];

export { authProtectedRoutes, publicRoutes };
