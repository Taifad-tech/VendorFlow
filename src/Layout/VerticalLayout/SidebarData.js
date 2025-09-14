import { FiUsers } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";
import { MdOutlinePayments } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { LiaHandshake } from "react-icons/lia";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { GoChecklist } from "react-icons/go";
import { AiOutlineStock } from "react-icons/ai";
import { LuLogs } from "react-icons/lu";
import { LuTrendingUpDown } from "react-icons/lu";

const SidebarData = [
  {
    id: "1",
    label: "Dashboard",
    icon: MdOutlineSpaceDashboard,
    isHasArrow: true,
    url: "/dashboard",
    role: ['admin', 'vendor']
  },
   {
    id: "12",
    label: "Forcastings",
    icon: LuTrendingUpDown ,
    isHasArrow: true,
    url: "/forcasting",
    role: ['admin','vendor']
  },
  {
    id: "2",
    label: "Vendor List",
    icon: FiUsers,
    isHasArrow: true,
    url:"/vendor-list",
    role: ['admin']
  },
  {
    id: "3",
    label: "Category",
    icon: BiCategory,
    subItem: [
      { sublabel: "Create Category", link: "/create-category" },
      { sublabel: "Category List", link: "/category-list" },
    ],
    role: ['vendor']
  },
  {
    id: "4",
    label: "Supplier",
    icon: FiUsers,
    subItem: [
      { sublabel: "Create Supplier", link: "/create-supplier" },
      { sublabel: "Supplier List", link: "/supplier-list" },
    ],
    role: ['vendor']
  },
   {
    id: "5",
    label: "Product",
    icon: BsBoxSeam,
    subItem: [
      { sublabel: "Add Product", link: "/add-product" },
      { sublabel: "Product List", link: "/product-list" },
    ],
    role: ['vendor']
  },
  
    {
    id: "6",
    label: "Supplier Products",
    icon: LiaHandshake,
    subItem: [
      { sublabel: "Create Supplier Products", link: "/create-supplier-products" },
      { sublabel: "Supplier Products List", link: "/supplier-products-list" },
    ],
    role: ['vendor']
  },
    {
    id: "7",
    label: "Purchase Order",
    icon: HiOutlineClipboardDocumentList  ,
    subItem: [
      { sublabel: "Create Purchase Order", link: "/create-purchase-order" },
      { sublabel: "Purchase Order List", link: "/purchase-order-list" },
    ],
    role: ['vendor']
  },
  {
    id: "8",
    label: "Sale Order",
    icon: GoChecklist   ,
    subItem: [
      { sublabel: "Create Sale Order", link: "/create-sale-order" },
      { sublabel: "Sale Order List", link: "/sale-order-list" },
    ],
    role: ['vendor']
  },
  {
    id: "9",
    label: "Stock",
    icon: AiOutlineStock,
    subItem: [
      { sublabel: "Stock Summary", link: "/stock-summary" },
      { sublabel: "Sold History", link: "/sold-history" },
      { sublabel: "Purchase", link: "/purchase" },
    ],
    role: ['vendor']
  },
  {
    id: "10",
    label: "Onboard",
    icon: MdOutlineSpaceDashboard,
    isHasArrow: true,
    url: "/onboard",
    role: ['onBoarding']
  },
  {
    id: "11",
    label: "Payment",
    icon: MdOutlinePayments,
    isHasArrow: true,
    url: "/payments",
    // subItem: [
    //   { sublabel: "Monthly Subscription", link: "/monthly-subscribtion" },
    //   { sublabel: "Payment Integration", link: "/payment-integration" },
    // ],
    role: ['vendor']
  },
    {
    id: "11",
    label: "Errors",
    icon: LuLogs,
    isHasArrow: true,
    url: "/errors",
    role: ['admin']
  },


  // {
  //     label: "Email",
  //     icon: "mdi mdi-email-outline",
  //     subItem: [
  //         { sublabel: "Inbox", link: "/inbox" },
  //         { sublabel: "Read Email", link: "/read-email" },
  //         { sublabel: "Email Compose", link: "/compose-email" },
  //     ],
  // },
  // {
  //     label: "Pages",
  //     isMainMenu: true,
  // },
  // {
  //     label: "Authentication",
  //     icon: "mdi mdi-account-circle-outline",
  //     subItem: [
  //         { sublabel: "Login", link: "/auth-login" },
  //         { sublabel: "Register", link: "/auth-register" },
  //         { sublabel: "Recover Password", link: "/auth-recoverpw" },
  //         { sublabel: "Lock Screen", link: "/auth-lock-screen" },
  //     ],
  // },
  // {
  //     label: "Utility",
  //     icon: "mdi mdi-format-page-break",
  //     subItem: [
  //         { sublabel: "Starter Page", link: "/pages-starter" },
  //         { sublabel: "Maintenance", link: "/pages-maintenance" },
  //         { sublabel: "Coming Soon", link: "/pages-comingsoon" },
  //         { sublabel: "Timeline", link: "/pages-timeline" },
  //         { sublabel: "FAQs", link: "/pages-faqs" },
  //         { sublabel: "Pricing", link: "/pages-pricing" },
  //         { sublabel: "Error 404", link: "/pages-404" },
  //         { sublabel: "Error 500", link: "/pages-500" },
  //     ],
  // },
  // {
  //     label: "Components",
  //     isMainMenu: true,
  // },
  // {
  //     label: "UI Elements",
  //     icon: "mdi mdi-briefcase-variant-outline",
  //     subItem: [
  //         { sublabel: "Alerts", link: "/ui-alerts" },
  //         { sublabel: "Badge", link: "/ui-badge" },
  //         { sublabel: "Breadcrumb", link: "/ui-breadcrumb" },
  //         { sublabel: "Buttons", link: "/ui-buttons" },
  //         { sublabel: "Cards", link: "/ui-cards" },
  //         { sublabel: "Carousel", link: "/ui-carousel" },
  //         { sublabel: "Dropdowns", link: "/ui-dropdowns" },
  //         { sublabel: "Grid", link: "/ui-grid" },
  //         { sublabel: "Images", link: "/ui-images" },
  //         { sublabel: "Lightbox", link: "/ui-lightbox" },
  //         { sublabel: "Modals", link: "/ui-modals" },
  //         { sublabel: "Offcanvas", link: "/ui-offcanvas" },
  //         { sublabel: "Range Slider", link: "/ui-rangeslider" },
  //         { sublabel: "Session Timeout", link: "/ui-sessiontimeout" },
  //         { sublabel: "Pagination", link: "/ui-pagination" },
  //         { sublabel: "Progress Bars", link: "/ui-progressbars" },
  //         { sublabel: "Placeholders", link: "/ui-placeholders" },
  //         { sublabel: "Tabs & Accordions", link: "/ui-tabs-accordions" },
  //         { sublabel: "Typography", link: "/ui-typography" },
  //         { sublabel: "Toasts", link: "/ui-toasts" },
  //         { sublabel: "Video", link: "/ui-video" },
  //         { sublabel: "Popovers & Tooltips", link: "/ui-popovers" },
  //         { sublabel: "Rating", link: "/ui-rating" },
  //     ],
  // },
  // {
  //     label: "Forms",
  //     icon: "ri-eraser-fill",
  //     issubMenubadge: true,
  //     bgcolor: "bg-danger",
  //     badgeValue: "8",
  //     subItem: [
  //         { sublabel: "Form Elements", link: "/form-elements" },
  //         { sublabel: "Form Validation", link: "/form-validation" },
  //         { sublabel: "Form Advanced Plugins", link: "/form-advanced" },
  //         { sublabel: "Form Editor", link: "/form-editor" },
  //         { sublabel: "Form File Upload", link: "/form-uploads" },
  //         { sublabel: "Form Wizard", link: "/form-wizard" },
  //         { sublabel: "Form Mask", link: "/form-mask" },
  //     ],
  // },
  // {
  //     label: "Tables",
  //     icon: "ri-table-2",
  //     subItem: [
  //         { sublabel: "Basic Tables", link: "/tables-basic" },
  //         { sublabel: "List Js", link: "/tables-listjs" },
  //         { sublabel: "React Datatables", link: "/table-datatables" },
  //     ],
  // },
  // {
  //     label: "Charts",
  //     icon: "ri-bar-chart-line",
  //     subItem: [
  //         { sublabel: "Apex Charts", link: "/chart-apexcharts" },
  //         { sublabel: "Chartjs Charts", link: "/chart-chartjscharts" },
  //         { sublabel: "Re Charts", link: "/chart-floatcharts" },
  //         { sublabel: "Knob Charts", link: "/chart-jknobcharts" },
  //         { sublabel: "Sparkline Charts", link: "/chart-sparklinecharts" },
  //     ],
  // },
  // {
  //     label: "Icons",
  //     icon: "ri-brush-line",
  //     subItem: [
  //         { sublabel: "Box Icons", link: "/icon-boxicon" },
  //         { sublabel: "Material Design", link: "/icons-materialdesign" },
  //         { sublabel: "Dripicons", link: "/icon-dripicons" },
  //         { sublabel: "Font Awesome", link: "/icons-fontawesome" },
  //     ],
  // },
  // {
  //     label: "Maps",
  //     icon: "ri-map-pin-line",
  //     subItem: [
  //         { sublabel: "Google Maps", link: "/maps-google" },
  //         { sublabel: "Vector Maps", link: "/maps-vector" },
  //     ],
  // },
  // {
  //     label: "Multi Level",
  //     icon: "ri-share-line",
  //     subItem: [
  //         { sublabel: "Level 1.1", link: "/#" },
  //         {
  //             sublabel: "Level 1.2", link: "/#",
  //             subMenu: [
  //                 { title: "Level 2.1" },
  //                 { title: "Level 2.2" },
  //             ],
  //         },
  //     ],
  // },
];
export default SidebarData;
