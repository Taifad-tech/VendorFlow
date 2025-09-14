import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Container,
  Popover,
  PopoverBody,
  Row,
  Table,
  UncontrolledTooltip,
} from "reactstrap";
import { FaEdit } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import { MdOutlineCancelPresentation } from "react-icons/md";
import { GiConfirmed } from "react-icons/gi";
import { FaTruck } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { downloadCSV } from "../../helpers/utils";

const SalesOrderList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [popoverState, setPopoverState] = useState({});
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
  });

  const togglePopover = (type, id) => {
    setPopoverState((prev) => ({
      ...prev,
      [`${type}-${id}`]: !prev[`${type}-${id}`],
    }));
  };

  const editRow = (id) => {
    navigate("/update-sale-order/" + id);
  };

  const confirmOrder = async (id) => {
    try {
      setLoading(true);
      await request({
        url: `/sales-order/${id}/confirm`,
        method: "POST",
        data: {},
      });
      toast.success("Order confirmed!");
      getList();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to confirm order");
    } finally {
      setLoading(false);
    }
  };

  const shipOrder = async (id) => {
    try {
      setLoading(true);
      await request({ url: `/sales-order/${id}/ship`, method: "POST" });
      toast.success("Order shipped!");
      getList();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to ship order");
    } finally {
      setLoading(false);
    }
  };

  const completeOrder = async (id) => {
    try {
      setLoading(true);
      await request({ url: `/sales-order/${id}/complete`, method: "POST" });
      toast.success("Order completed!");
      getList();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to complete order");
    } finally {
      setLoading(false);
    }
  };

  const cancelOrder = async (id) => {
    try {
      await request({ url: `/sales-order/${id}/cancel`, method: "POST" });
      toast.success("Sales Order cancelled!");
      getList();
    } catch (error) {
      toast.error("Failed to cancel sales order. Please try again.");
    }
  };

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/sales-order?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });
      setTableData(response.data.items);
      setPagination({
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
      });
    } catch (error) {
      toast.error("Error fetching sales orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList(1);
  }, []);

  const downloadFile = async () => {
    downloadCSV('/sales-order', 'supplier products', toast)
  };

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Sales Order List" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <div className="d-flex align-items-center justify-content-between">
                <h5 className="fw-bold">Products</h5>
                {tableData && tableData.length > 0 && <button className="btn btn-primary mb-3" onClick={downloadFile}>
                  Export CSV
                </button>}
              </div>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Order No</th>
                      <th>Customer</th>
                      <th>Products</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="text-center">
                          Loading...
                        </td>
                      </tr>
                    ) : tableData.length > 0 ? (
                      tableData.map((item) => (
                        <tr key={item._id}>
                          <td>{item.orderNumber}</td>
                          <td>{item.customer?.name}</td>
                          <td>
                            <ul>
                              {item.items.map((i, idx) => (
                                <li key={idx}>
                                  {i.name} ({i.qty} x {i.unitPrice})
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td>{item.totalAmount}</td>
                          <td>
                            <span
                              className={`badge bg-${
                                item.status === "draft"
                                  ? "secondary"
                                  : item.status === "confirmed"
                                  ? "warning"
                                  : item.status === "shipped"
                                  ? "info"
                                  : item.status === "completed"
                                  ? "success"
                                  : "danger"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <button
                                id={`edit-${item._id}`}
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => editRow(item._id)}
                              >
                                <FaEdit />
                              </button>
                              <UncontrolledTooltip target={`edit-${item._id}`}>
                                Update
                              </UncontrolledTooltip>

                              {item.status === "draft" && (
                                <>
                                  <button
                                    id={`confirm-${item._id}`}
                                    className="btn btn-outline-success btn-sm"
                                    onClick={() => confirmOrder(item._id)}
                                  >
                                    <GiConfirmed />
                                  </button>
                                  <UncontrolledTooltip
                                    target={`confirm-${item._id}`}
                                  >
                                    Confirm
                                  </UncontrolledTooltip>
                                </>
                              )}
                              {item.status === "confirmed" && (
                                <>
                                  <button
                                    id={`ship-${item._id}`}
                                    className="btn btn-outline-warning btn-sm"
                                    onClick={() => shipOrder(item._id)}
                                  >
                                    <FaTruck />
                                  </button>
                                  <UncontrolledTooltip
                                    target={`ship-${item._id}`}
                                  >
                                    Ship
                                  </UncontrolledTooltip>
                                </>
                              )}
                              {item.status === "shipped" && (
                                <>
                                  <button
                                    id={`complete-${item._id}`}
                                    className="btn btn-outline-success btn-sm"
                                    onClick={() => completeOrder(item._id)}
                                  >
                                    <FaCheckCircle />
                                  </button>
                                  <UncontrolledTooltip
                                    target={`complete-${item._id}`}
                                  >
                                    Complete
                                  </UncontrolledTooltip>
                                </>
                              )}
                              {item.status !== "cancelled" && (
                                <>
                                  <button
                                    id={`cancel-${item._id}`}
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => cancelOrder(item._id)}
                                  >
                                    <MdOutlineCancelPresentation />
                                  </button>
                                  <UncontrolledTooltip
                                    target={`cancel-${item._id}`}
                                  >
                                    Cancel
                                  </UncontrolledTooltip>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center">
                          No sales orders found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
          {tableData && tableData.length > 0 && (
            <Row className="justify-content-end">
              <Col lg={6} className="d-flex justify-content-end">
                <Card>
                  <CardBody>
                    <div className="d-flex justify-content-end">
                      <ul className="pagination pagination-rounded mb-0">
                        <li
                          className={`page-item ${
                            pagination.page === 1 ? "disabled" : ""
                          }`}
                        >
                          <button
                            className="page-link"
                            onClick={() => getList(pagination.page - 1)}
                            disabled={pagination.page === 1}
                          >
                            <i className="mdi mdi-chevron-left"></i>
                          </button>
                        </li>

                        {[
                          ...Array(
                            Math.ceil(pagination.total / pagination.limit)
                          ),
                        ].map((_, index) => (
                          <li
                            key={index}
                            className={`page-item ${
                              pagination.page === index + 1 ? "pagination-active" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => getList(index + 1)}
                            >
                              {index + 1}
                            </button>
                          </li>
                        ))}

                        <li
                          className={`page-item ${
                            pagination.page ===
                            Math.ceil(pagination.total / pagination.limit)
                              ? "disabled"
                              : ""
                          }`}
                        >
                          <button
                            className="page-link"
                            onClick={() => getList(pagination.page + 1)}
                            disabled={
                              pagination.page ===
                              Math.ceil(pagination.total / pagination.limit)
                            }
                          >
                            <i className="mdi mdi-chevron-right"></i>
                          </button>
                        </li>
                      </ul>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </div>
    </React.Fragment>
  );
};

export default SalesOrderList;
