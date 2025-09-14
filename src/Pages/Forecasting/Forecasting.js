import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  CardBody,
  Row,
  Col,
  Button,
  Spinner,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Toaster } from "react-hot-toast";
import { request } from "../../api/axiosInstance";
import { useAuth } from "../../store/auth";
import Chart from "react-apexcharts";

// Dummy forecast data
const dummyForecast = [
  {
    _id: "1",
    itemId: "prod-101",
    productName: "Product A",
    productSku: "SKU-101",
    supplierId: "sup-501",
    supplierName: "Supplier X",
    forecast_result: Array.from({ length: 30 }, (_, i) => ({
      date: `2025-09-${String(i + 1).padStart(2, "0")}`,
      mean: Math.floor(Math.random() * 200) + 50,
    })),
  },
  {
    _id: "2",
    itemId: "prod-202",
    productName: "Product B",
    productSku: "SKU-202",
    supplierId: "sup-502",
    supplierName: "Supplier Y",
    forecast_result: Array.from({ length: 15 }, (_, i) => ({
      date: `2025-09-${String(i + 1).padStart(2, "0")}`,
      mean: Math.floor(Math.random() * 120) + 30,
    })),
  },
];

const Forecasting = () => {
  const { userId, userRole } = useAuth();
  const [loading, setLoading] = useState(false);
  const [forecastData, setForecastData] = useState([]);
  const [type, setType] = useState("daily_demand");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [vendor, setVendor] = useState([]);
  const [selectedVendorId, setSelectedVendorId] = useState("");
  const [vendorListloading, setVendorListLoading] = useState(false);

  const getForecasting = async () => {
    setLoading(true);
    try {
      const forecastResponse = await request({
        url: "/forecast",
        method: "POST",
        data: { vendorId: userId, type },
      });

      const data = dummyForecast;
      setForecastData(data);
      if (!selectedProduct && data.length > 0) {
        setSelectedProduct(data[0]._id);
      }
    } catch (error) {
      setForecastData(dummyForecast);
      if (!selectedProduct && dummyForecast.length > 0) {
        setSelectedProduct(dummyForecast[0]._id);
      }
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getForecasting();
  }, [type]);


  const selectedForecast =
    forecastData.find((item) => item._id === selectedProduct) || null;

  const chartOptions = {
    chart: { type: "line", toolbar: { show: true } },
    xaxis: {
      categories: selectedForecast?.forecast_result.map((f) => f.date) || [],
      labels: { rotate: -45, hideOverlappingLabels: true },
    },
    stroke: { curve: "smooth" },
    markers: { size: 3 },
    dataLabels: { enabled: false },
    tooltip: { x: { format: "yyyy-MM-dd" } },
  };

  const chartSeries = [
    {
      name: "Forecast Demand",
      data: selectedForecast?.forecast_result.map((f) => f.mean) || [],
    },
  ];

  const getList = async () => {
    try {
      setVendorListLoading(true);
      const response = await request({
        url: `/admin/users`,
        method: "GET",
      });
      setSelectedVendorId(response[0]._id);
      setVendor((prev) => [
        ...prev,
        ...response.map((item) => ({
          label: item.name,
          value: item._id,
        })),
      ]);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setVendorListLoading(false);
    }
  };

  useEffect(() => {
    if (userRole === 'admin') {
      getList();
    }
  }, []);

  const handleChange = (e) => {
    const id = e.target.value;
    setSelectedVendorId(id);
  };

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor Flow" breadcrumbItem="Forecasting" />

          <Card className="border-0 shadow-sm mb-3">
            <CardBody>
              <Row className="align-items-center">
                <Col md={4}>
                  <FormGroup>
                    <Label for="typeFilter" className="fw-bold">
                      Forecast Type
                    </Label>
                    <Input
                      type="select"
                      id="typeFilter"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      <option value="daily_demand">Daily Demand</option>
                      <option value="cost">Cost</option>
                    </Input>
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label for="productFilter" className="fw-bold">
                      Select a Product
                    </Label>
                    <Input
                      type="select"
                      id="productFilter"
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                    >
                      {forecastData.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.productName}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                </Col>

                <Col md="auto" className="mt-3">
                  <Button
                    color="primary"
                    className="d-flex align-items-center gap-2"
                    onClick={getForecasting}
                  >
                    {loading ? <Spinner size="sm" /> : <i className="mdi mdi-refresh"></i>}
                    Refresh
                  </Button>
                </Col>

                {userRole === "admin" && (
                  <Col md={3}>
                    <FormGroup>
                      <Label for="vendorSelect" className="fw-bold">
                        Select Vendor
                      </Label>
                      <Input
                        type="select"
                        id="vendorSelect"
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
                    </FormGroup>
                  </Col>
                )}
              </Row>
            </CardBody>
          </Card>

          <Card className="border-0 shadow-sm mb-3">
            <CardBody>
              <h5 className="fw-bold mb-3">Forecast Charts</h5>

              {selectedForecast ? (
                <>
                  <Row className="mb-4">
                    <Col md={12}>
                      <Chart
                        options={chartOptions}
                        series={chartSeries}
                        type="line"
                        height={350}
                      />
                    </Col>
                  </Row>

                  <Row>
                    <Col md={12}>
                      <Chart
                        options={{
                          ...chartOptions,
                          chart: { type: "bar", toolbar: { show: true } },
                          plotOptions: {
                            bar: { columnWidth: "50%", borderRadius: 5 },
                          },
                        }}
                        series={chartSeries}
                        type="bar"
                        height={350}
                      />
                    </Col>
                  </Row>
                </>
              ) : (
                <div className="text-center text-muted">No forecast data available</div>
              )}
            </CardBody>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardBody>
              <h5 className="fw-bold mb-3">Forecast Data</h5>
              <div className="table-responsive">
                <table className="table table-bordered align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Date</th>
                      <th>Mean</th>
                      <th>Product</th>
                      <th>Supplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="text-center">
                          <Spinner color="primary" />
                        </td>
                      </tr>
                    ) : selectedForecast ? (
                      selectedForecast.forecast_result.map((res, idx) => (
                        <tr key={`${selectedForecast._id}-${idx}`}>
                          <td>{res.date}</td>
                          <td>{res.mean}</td>
                          <td>{selectedForecast.productName || "N/A"}</td>
                          <td>{selectedForecast.supplierName || "N/A"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No forecast data found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardBody>
          </Card>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Forecasting;
