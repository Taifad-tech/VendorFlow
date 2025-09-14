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
import { GiReceiveMoney } from "react-icons/gi";
import { MdOutlineCancelPresentation } from "react-icons/md";
import { TbPlaceholder } from "react-icons/tb";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { downloadCSV } from "../../helpers/utils";

const PurchaseOrderList = () => {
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
    navigate("/update-purchase-order/" + id);
  };

  const recieveOrder = async (item) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/purchase-order/${item?._id}/receive`,
        method: "POST",
        data: {receipts: item.items},
      });
      if (response) {
        toast.success("Order marked as received!");
        getList();
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async (id) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/purchase-order/${id}/place`,
        method: "POST",
        data: {},
      });
      if (response) {
        toast.success("Order placed successfully!");
        getList();
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteRow = async (id) => {
    try {
      const response = await request({
        url: `/purchase-order/${id}/cancel`,
        method: "POST",
        data: {},
      });
      if (response) {
        toast.success("Purchase Order cancel successfully!");
        getList();
      }
    } catch (error) {
      console.error("Error", error);
      toast.error("Failed to cancel purchase order. Please try again.");
    }
  };

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/purchase-order?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });
      setTableData(response.data.items);
      setPagination({
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
      });
    } catch (error) {
      console.error("Error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList(1);
  }, []);

  const downloadFile = async () => {
    downloadCSV('/purchase-order', 'Purchase Order', toast)
  };

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs
            title="Vendor flow"
            breadcrumbItem="Purchase Order List"
          />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <div className="d-flex align-items-center justify-content-between">
                <h5 className="fw-bold">Products</h5>
                {tableData && tableData.length > 0 && <button className="btn btn-primary mb-3" onClick={downloadFile}>
                  Export CSV
                </button>}
              </div>
              <div className="table-responsive">
                <div style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
                  <Table className="align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Order No</th>
                        <th>SKU</th>
                        <th>Product Name</th>
                        <th>Unit Price</th>
                        <th>Supplier Name</th>
                        <th>Supplier Lot#</th>
                        <th>Order Qty</th>
                        <th>Receive Qty</th>
                        <th>Status</th>
                        <th>Order No</th>
                        <th>Total Amount</th>
                        <th>Currency</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan="10" className="text-center">
                            <div
                              className="spinner-border text-primary"
                              role="status"
                            >
                              <span className="visually-hidden">
                                Loading...
                              </span>
                            </div>
                          </td>
                        </tr>
                      ) : tableData && tableData.length > 0 ? (
                        tableData.map((item) => (
                          <tr key={item._id}>
                            <td>{item.orderNumber}</td>
                            <td>
                              <ul className="mb-0 list-disc ps-3">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.sku}</li>
                                ))}
                              </ul>
                            </td>
                            <td>
                              <ul className="mb-0 list-disc ps-3">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.name}</li>
                                ))}
                              </ul>
                            </td>
                            <td>
                              <ul className="mb-0 list-disc ps-3">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.unitPrice}</li>
                                ))}
                              </ul>
                            </td>

                            <td>{item.supplierId?.name}</td>
                            <td>
                              <ul className="mb-0 list-disc ps-3">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.supplierLotNumber}</li>
                                ))}
                              </ul>
                            </td>
                            <td>
                              <ul className="mb-0 list-disc ps-3">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.qty}</li>
                                ))}
                              </ul>
                            </td>
                            <td>
                              <ul className="list-unstyled mb-0">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.receivedQty}</li>
                                ))}
                              </ul>
                            </td>
                           <td>
                              {item.status === "draft" ? (
                                <span className="badge bg-success">{item.status}</span>
                              ) : item.status === "ordered" ? (
                                <span className="badge bg-warning">{item.status}</span>
                              ) : item.status === "received" ? (
                                <span className="badge bg-success">{item.status}</span>
                              ) : item.status === "cancelled" ? (
                                <span className="badge bg-danger">{item.status}</span>
                              ) : (
                                <span className="badge">{item.status}</span>
                              )}
                            </td>
                            <td>{item.orderNumber}</td>
                            <td>{item.totalAmount}</td>
                            <td>
                              <ul className="mb-0 list-disc ps-3">
                                {item.items.map((i, idx) => (
                                  <li key={idx}>{i.currency}</li>
                                ))}
                              </ul>
                            </td>
                            <td>
                              <div className="d-flex gap-2">
                               {item.status !== 'cancelled' && 
                               <>
                               <button
                                  id={`edit-${item._id}`}
                                  className="btn btn-outline-primary btn-sm"
                                  onClick={() => editRow(item._id)}
                                >
                                  <FaEdit />
                                </button>
                                <UncontrolledTooltip
                                  placement="bottom"
                                  target={`edit-${item._id}`}
                                >
                                  Update
                                </UncontrolledTooltip>
                               </>
}
                                {item.status === "draft" && (
                                  <>
                                    <button
                                      id={`place-${item._id}`}
                                      className="btn btn-outline-success btn-sm"
                                      onClick={() =>
                                        togglePopover("place", item._id)
                                      }
                                    >
                                      <TbPlaceholder />
                                    </button>
                                    <UncontrolledTooltip
                                      placement="bottom"
                                      target={`place-${item._id}`}
                                    >
                                      Place
                                    </UncontrolledTooltip>
                                    <Popover
                                      placement="left"
                                      isOpen={
                                        popoverState[`place-${item._id}`] ||
                                        false
                                      }
                                      target={`place-${item._id}`}
                                      toggle={() =>
                                        togglePopover("place", item._id)
                                      }
                                    >
                                      <PopoverBody>
                                        <p className="mb-2">
                                          Place this order?
                                        </p>
                                        <div className="text-end">
                                          <button
                                            className="btn btn-sm btn-secondary me-2"
                                            onClick={() =>
                                              togglePopover("place", item._id)
                                            }
                                          >
                                            Cancel
                                          </button>
                                          <button
                                            className="btn btn-sm btn-success"
                                            onClick={() => {
                                              placeOrder(item._id);
                                              togglePopover("place", item._id);
                                            }}
                                          >
                                            Confirm
                                          </button>
                                        </div>
                                      </PopoverBody>
                                    </Popover>
                                  </>
                                )}
                                {item.status === "ordered" && item.status !== "received" && (
                                  <>
                                    <button
                                      id={`receive-${item._id}`}
                                      className="btn btn-outline-warning btn-sm"
                                      onClick={() =>
                                        togglePopover("receive", item._id)
                                      }
                                    >
                                      <GiReceiveMoney />
                                    </button>

                                    <UncontrolledTooltip
                                      placement="bottom"
                                      target={`receive-${item._id}`}
                                    >
                                      Received
                                    </UncontrolledTooltip>
                                    <Popover
                                      placement="left"
                                      isOpen={
                                        popoverState[`receive-${item._id}`] ||
                                        false
                                      }
                                      target={`receive-${item._id}`}
                                      toggle={() =>
                                        togglePopover("receive", item._id)
                                      }
                                    >
                                      <PopoverBody>
                                        <p className="mb-2">
                                          Mark as received?
                                        </p>
                                        <div className="text-end">
                                          <button
                                            className="btn btn-sm btn-secondary me-2"
                                            onClick={() =>
                                              togglePopover("receive", item._id)
                                            }
                                          >
                                            Cancel
                                          </button>
                                          <button
                                            className="btn btn-sm btn-warning"
                                            onClick={() => {
                                              recieveOrder(item);
                                              togglePopover(
                                                "receive",
                                                item._id
                                              );
                                            }}
                                          >
                                            Confirm
                                          </button>
                                        </div>
                                      </PopoverBody>
                                    </Popover>
                                  </>
                                )}

                               {item.status !== 'cancelled' && <>
                                <button
                                  id={`cancel-${item._id}`}
                                  className="btn btn-outline-danger btn-sm"
                                  onClick={() =>
                                    togglePopover("cancel", item._id)
                                  }
                                >
                                  <MdOutlineCancelPresentation />
                                </button>
                                <UncontrolledTooltip
                                  placement="bottom"
                                  target={`cancel-${item._id}`}
                                >
                                  Cancel
                                </UncontrolledTooltip>
                                <Popover
                                  placement="left"
                                  isOpen={
                                    popoverState[`cancel-${item._id}`] || false
                                  }
                                  target={`cancel-${item._id}`}
                                  toggle={() =>
                                    togglePopover("cancel", item._id)
                                  }
                                >
                                  <PopoverBody>
                                    <p className="mb-2">
                                      Cancel this purchase order?
                                    </p>
                                    <div className="text-end">
                                      <button
                                        className="btn btn-sm btn-secondary me-2"
                                        onClick={() =>
                                          togglePopover("cancel", item._id)
                                        }
                                      >
                                        Back
                                      </button>
                                      <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => {
                                          deleteRow(item._id);
                                          togglePopover("cancel", item._id);
                                        }}
                                      >
                                        Confirm
                                      </button>
                                    </div>
                                  </PopoverBody>
                                </Popover>
                                </>}

                                {item.status === 'cancelled' && 'No Actions'}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="10" className="text-center">
                            No product found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>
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

export default PurchaseOrderList;
