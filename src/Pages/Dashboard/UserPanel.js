import React, { useEffect, useState } from "react";
import { Card, Col, Row, Button } from "reactstrap";
import { request } from "../../api/axiosInstance";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegClock } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { SlGraph } from "react-icons/sl";
import { MdErrorOutline } from "react-icons/md";
import { BsGraphUp } from "react-icons/bs";
import { Input, FormGroup, Label } from "reactstrap";

// import { FaSearch } from "react-icons/fa";
import { useAuth } from "../../store/auth";
// import toast from "react-hot-toast";

const UserPanel = ({vendor, selectedVendorId, vendorListloading, setSelectedVendorId}) => {
  const { userName, userId, userRole } = useAuth();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [purchaseStats, setPurchaseStats] = useState(null);
  const [purchaseChart, setPurchaseChart] = useState(null);

  const [salesStats, setSalesStats] = useState(null);
  const [salesChart, setSalesChart] = useState(null);

  const [inventoryStats, setInventoryStats] = useState(null);
  const [inventoryChart, setInventoryChart] = useState(null);

  const [topProductsSales, setTopProductsSales] = useState(null);
  const [topProductsPurchases, setTopProductsPurchases] = useState(null);

  const [topProductsSalesChart, setTopProductsSalesChart] = useState(null);
  const [topProductsPurchasesChart, setTopProductsPurchasesChart] =
    useState(null);

  const [monthlySpend, setMonthlySpend] = useState(null);
  const [activeSuppliers, setActiveSuppliers] = useState(null);
  const [supplierReorder, setSupplierReorder] = useState(null);
  const [loading, setLoading] = useState(false);


 const handleChange = (e) => {
      const id = e.target.value;
      setSelectedVendorId(id);
    };

  const commonPayload = {
    vendorId: selectedVendorId ||  userId,
    range: "",
    startDate: startDate || "",
    endDate: endDate || "",
  };

  const fetchStats = async (url, data, setter) => {
    try {
      setLoading(true);
      const response = await request({
        url,
        method: "POST",
        data,
      });
      setter(response);
    } catch (error) {
      console.error(`Error fetching ${url}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const getAllStats = async () => {
    await fetchStats("/stats/purchase/stats", commonPayload, setPurchaseStats);
    // await fetchStats("/stats/purchase/chart", commonPayload, setPurchaseChart);

    // await fetchStats("/stats/sales/stats", commonPayload, setSalesStats);
    // await fetchStats("/stats/sales/chart", commonPayload, setSalesChart);

    // await fetchStats(
    //   "/stats/inventory/stats",
    //   commonPayload,
    //   setInventoryStats
    // );
    // await fetchStats(
    //   "/stats/inventory/chart",
    //   commonPayload,
    //   setInventoryChart
    // );

    // await fetchStats(
    //   "/stats/top-products/sales",
    //   commonPayload,
    //   setTopProductsSales
    // );
    // await fetchStats(
    //   "/stats/top-products/purchases",
    //   commonPayload,
    //   setTopProductsPurchases
    // );
    // await fetchStats(
    //   "/stats/top-products/sales/chart",
    //   commonPayload,
    //   setTopProductsSalesChart
    // );
    // await fetchStats(
    //   "/stats/top-products/purchases/chart",
    //   commonPayload,
    //   setTopProductsPurchasesChart
    // );
    await fetchStats(
      "/stats/monthly-spend/product/stats",
      commonPayload,
      setMonthlySpend
    );
    await fetchStats(
      "/stats/active-suppliers/supplier/stats",
      commonPayload,
      setActiveSuppliers
    );
    await fetchStats(
      "/stock/reorder",
      commonPayload,
      setSupplierReorder
    );
  };

  useEffect(() => {
    getAllStats();
  }, [selectedVendorId, userId]);

  const LoadingComponent = () => {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "60px" }}
      >
        <div
          className="spinner-border text-primary"
          role="status"
          style={{ width: "1.5rem", height: "1.5rem" }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  };

  return (
    <React.Fragment>
      {/* <h2 className="mb-1 text-dark fw-medium">Vendor</h2>
      <p className="mb-4 fw-medium">
        Manage Suppliers, Purchase Order, and Inventory
      </p> */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-1 text-dark fw-medium">{userName}</h2>
          <p className="mb-0 fw-medium">
            Manage Suppliers, Purchase Order, and Inventory
          </p>
        </div>

        <div className="mb-3 d-flex gap-2 align-items-center">
          {userRole === "admin" && (
            <FormGroup className="mt-3">
              {/* <Label for="vendorSelect" className="col-sm-3 col-form-label text-dark">
      Select Vendor
    </Label> */}
              <div>
                <Input
                  type="select"
                  id="vendorSelect"
                  name="vendor"
                  className="text-dark bg-white"
                  value={selectedVendorId}
                  onChange={handleChange}
                >
                  <option value="">-- Select a Vendor --</option>
                  {vendor.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </Input>
              </div>
            </FormGroup>
          )}

          <input
            type="date"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            placeholder="Start date"
            style={{ maxWidth: 180 }}
          />
          <input
            type="date"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            placeholder="End date"
            style={{ maxWidth: 180 }}
          />
          <Button color="primary" onClick={getAllStats} disabled={vendorListloading || loading}>
            Apply
          </Button>
        </div>

        {/* <div>
        <Button outline className="d-flex align-items-center gap-2">
          <FaSearch /> Find Suppliers
        </Button>
      </div> */}
      </div>

      <Row>
        <Col xl={3} sm={6}>
          <Card className="p-3 rounded-0 border">
            <div className="d-flex align-items-center justify-content-between">
              <p className="mb-0 fw-medium">Active Purchase Order</p>
              <MdOutlineShoppingCart className="text-primary" size={18} />
            </div>
            {vendorListloading || loading ? (
              <LoadingComponent />
            ) : (
              <div>
                <h3 className="my-2 fw-medium">
                  {purchaseStats?.byStatus.find((x) => x.status === "ordered")
                    ?.count || 0}
                </h3>
                <div className="d-flex align-items-center">
                  <FaRegClock size={14} className="text-danger" />
                  <h6 className="mb-0 ps-1 text-danger">
                    {purchaseStats?.byStatus.find((x) => x.status === "draft")
                      ?.count || 0}{" "}
                    pending approval
                  </h6>
                </div>
              </div>
            )}
          </Card>
        </Col>
        <Col xl={3} sm={6}>
          <Card className="p-3 rounded-0 border">
            <div className="d-flex align-items-center justify-content-between">
              <p className="mb-0 fw-medium">Active Suppliers</p>
              <FiUsers className="text-success" size={18} />
            </div>
            {vendorListloading || loading ? (
              <LoadingComponent />
            ) : (
              <div>
                <h3 className="my-2 fw-medium">
                  {activeSuppliers?.supplierCount}
                </h3>
                <div className="d-flex align-items-center">
                  <SlGraph size={14} className="text-success" />
                  <h6 className="mb-0 ps-1 text-success">
                    {activeSuppliers?.averageRating} avg rating
                  </h6>
                </div>
              </div>
            )}
          </Card>
        </Col>
        <Col xl={3} sm={6}>
          <Card className="p-3 rounded-0 border">
            <div className="d-flex align-items-center justify-content-between">
              <p className="mb-0 fw-medium">Monthly Spend</p>
              <BsGraphUp className="text-primary" size={18} />
            </div>
            {vendorListloading || loading ? (
              <LoadingComponent />
            ) : (
              <div>
                <h3 className="my-2 fw-medium">${monthlySpend?.totalSpend}</h3>
                <div className="d-flex align-items-center">
                  <h6 className="mb-0 ps-1">This month</h6>
                </div>
              </div>
            )}
          </Card>
        </Col>
        <Col xl={3} sm={6}>
          <Card className="p-3 rounded-0 border">
            <div className="d-flex align-items-center justify-content-between">
              <p className="mb-0 fw-medium">Reorders ALerts</p>
              <MdErrorOutline className="text-warning" size={18} />
            </div>
            {vendorListloading || loading ? (
              <LoadingComponent />
            ) : (
              <div>
                <h3 className="my-2 fw-medium">{supplierReorder?.count || 0}</h3>
                <div className="d-flex align-items-center">
                  <h6 className="mb-0 ps-1 text-warning">
                    Items need restocking
                  </h6>
                </div>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </React.Fragment>
  );
};

export default UserPanel;
