import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../../../components/Common/Breadcrumb";
import toast, { Toaster } from "react-hot-toast";
import {
  Popover,
  PopoverBody,
  Tooltip,
  CardBody,
  Card,
  Container,
} from "reactstrap";
import { FaCheck, FaEye } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { request } from "../../../api/axiosInstance";
import ApiModal from "../../ApiModal/ApiModal";
import { downloadCSV } from "../../../helpers/utils";
import { useAuth } from "../../../store/auth";

const VendorDetailPage = () => {
  const { id } = useParams();
    const { userName } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [vendorData, setVendorData] = useState({});
  const [loading, setLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(null);
  const [tooltipOpen, setTooltipOpen] = useState({});
  const [modalData, setModalData] = useState({
    apiUrl: "",
    heading: "",
    colType: [],
  });
  const purchaseOrderColumns = [
    {
      name: "orderNumber",
      label: "Order No",
      selector: (r) => r.orderNo,
      sortable: true,
    },
    { name: "sku", label: "SKU", selector: (r) => r.sku, sortable: true },
    {
      name: "name",
      label: "Product Name",
      selector: (r) => r.productName,
      sortable: true,
    },
    {
      name: "unitPrice",
      label: "Unit Price",
      selector: (r) => r.unitPrice,
      sortable: true,
    },
    {
      name: "supplierId_name",
      label: "Supplier Name",
      selector: (r) => r.supplierName,
      sortable: true,
    },
    {
      name: "supplierLotNumber",
      label: "Supplier Lot#",
      selector: (r) => r.supplierLot,
      sortable: true,
    },
    {
      name: "qty",
      label: "Order Qty",
      selector: (r) => r.orderQty,
      sortable: true,
    },
    {
      name: "receivedQty",
      label: "Receive Qty",
      selector: (r) => r.receiveQty,
      sortable: true,
    },
    {
      name: "status",
      label: "Status",
      selector: (r) => r.status,
      sortable: true,
    },
    {
      name: "totalAmount",
      label: "Total Amount",
      selector: (r) => r.totalAmount,
      sortable: true,
    },
    {
      name: "currency",
      label: "Currency",
      selector: (r) => r.currency,
      sortable: true,
    },
  ];

  const customerOrderColumns = [
    {
      name: "orderNumber",
      label: "Order No",
      selector: (r) => r.orderNo,
      sortable: true,
    },
    {
      name: "customer_name",
      label: "Customer",
      selector: (r) => r.customer,
      sortable: true,
    },
    {
      name: "name",
      label: "Products",
      selector: (r) => r.products,
      sortable: true,
    },
    { name: "totalAmount", label: "Total", selector: (r) => r.total, sortable: true },
    {
      name: "status",
      label: "Status",
      selector: (r) => r.status,
      sortable: true,
    },
  ];

  const inventoryColumns = [
    { name: "sku", label: "SKU", selector: (r) => r.sku, sortable: true },
    {
      name: "product",
      label: "Product",
      selector: (r) => r.product,
      sortable: true,
    },
    {
      name: "onHand",
      label: "On Hand",
      selector: (r) => r.onHand,
      sortable: true,
    },
    {
      name: "reserved",
      label: "Reserved",
      selector: (r) => r.reserved,
      sortable: true,
    },
    {
      name: "available",
      label: "Available",
      selector: (r) => r.available,
      sortable: true,
    },
    {
      name: "inTransit",
      label: "In Transit",
      selector: (r) => r.inTransit,
      sortable: true,
    },
    {
      name: "nextEta",
      label: "Next ETA",
      selector: (r) => r.nextEta,
      sortable: true,
    },
  ];

  const openDetailModal = (apiUrl, heading, colType) => {
    setModalData({
      apiUrl: `admin${apiUrl}`,
      heading,
      colType:
        colType === "purchaseCol"
          ? purchaseOrderColumns
          : colType === "salesCol"
            ? customerOrderColumns
            : inventoryColumns,
    });
    setShowModal(true);
  };

  const getVendor = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: `/admin/users/${id}`,
        method: "GET",
      });
      setVendorData(response?.data || {});
    } catch (error) {
      console.error("Error fetching vendor", error);
      toast.error("Failed to fetch vendor");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) getVendor();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const updateStatus = async (url) => {
    try {
      const response = await request({
        url,
        method: "POST",
        data: {},
      });
      if (response) {
        toast.success("Status Updated!");
        // refresh
        getVendor();
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error(error?.response?.data?.error || "Failed to update status.");
    }
  };

  const handleToggle = async (item) => {
    try {
      const updateResponse = await request({
        url: `/admin/users/${item._id}/status`,
        method: "PATCH",
        data: { active: !item.active },
      });
      if (updateResponse) {
        toast.success(
          updateResponse?.message || "User status updated successfully"
        );
        getVendor();
      }
    } catch (error) {
      console.error("Error toggling active:", error);
      toast.error(error?.response?.data?.message || "Error in updating status");
    }
  };

  const toggleTooltip = (key) => {
    setTooltipOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const downloadFile = async (url, title) => {
    downloadCSV(url, title, toast);
  };
  
const downloadDocuments = async () => {
  try {
    const response = await request({
      url: `/auth/download-doc/${vendorData._id}`,
      method: "GET",
      responseType: "blob",
    });

    const blob = new Blob([response], { type: response.type });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${vendorData.name}.pdf`); 
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    toast.error(error?.data?.message || "Error in downloading Document");
  }
};


  // helper to check if vendor data exists
  const hasVendor =
    vendorData && Object.keys(vendorData).length > 0 && vendorData._id;

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs
            title="Vendor Management"
            breadcrumbItem="Vendor Actions"
          />

          <Card className="border-0 shadow-sm w-100 mb-4">
            <CardBody>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="fw-bold mb-0">Vendor Actions</h5>
                <button className="btn btn-primary mb-3 btn-sm" onClick={() => { navigate('/vendor-list') }}>
                  Back
                </button>
              </div>

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status" />
                </div>
              ) : hasVendor ? (
                <div className="w-100 vendor-card">
                  {/* Top Row - Profile + Toggle + Badges */}
                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center w-100">
                    <div style={{ minWidth: 0 }}>
                      <h4 className="fw-bold mb-2">{vendorData.name}</h4>
                      <div className="d-flex flex-wrap gap-3 mb-2">
                        <div className="me-3">
                          <div className="small text-muted">Email</div>
                          <div className="fw-semibold">{vendorData.email}</div>
                        </div>
                        <div className="me-3">
                          <div className="small text-muted">Phone</div>
                          <div>{vendorData.phone || "N/A"}</div>
                        </div>
                        <div className="me-3">
                          <div className="small text-muted">Role</div>
                          <div>{vendorData.role || "User"}</div>
                        </div>
                        <div className="me-3">
                          <div className="small text-muted">Verified</div>
                          <span
                            className={`badge ${vendorData.verified ? "bg-success" : "bg-danger"
                              } fs-6 px-2 py-1`}
                          >
                            {vendorData.verified ? "Yes" : "No"}
                          </span>
                        </div>
                        <div>
                          <div className="small text-muted">Active</div>
                          <span
                            className={`badge ${vendorData.active ? "bg-success" : "bg-danger"
                              } fs-6 px-2 py-1`}
                          >
                            {vendorData.active ? "Yes" : "No"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 mt-md-0 d-flex flex-column align-items-end">
                      <div className="form-switch">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            cursor: "pointer",
                          }}
                          onClick={() => handleToggle(vendorData)}
                        >
                          <span style={{ fontSize: "20px" }}>
                            {vendorData.active ? (
                              <i className="fa fa-toggle-on text-success"></i>
                            ) : (
                              <i className="fa fa-toggle-off text-danger"></i>
                            )}
                          </span>
                          <span>
                            {vendorData.active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>

                      <div className="d-flex gap-2 mt-2">
                        <button
                          id={`accept-${vendorData._id}`}
                          className="btn btn-outline-success btn-sm"
                          onClick={() =>
                            setPopoverOpen(
                              popoverOpen === `accept-${vendorData._id}`
                                ? null
                                : `accept-${vendorData._id}`
                            )
                          }
                        >
                          <FaCheck />{" "}
                          <span className="ms-1 d-none d-md-inline">
                            Compliant
                          </span>
                        </button>

                        <Popover
                          placement="top"
                          isOpen={popoverOpen === `accept-${vendorData._id}`}
                          target={`accept-${vendorData._id}`}
                          toggle={() => setPopoverOpen(null)}
                        >
                          <PopoverBody>
                            <p className="mb-2">Mark this user as compliant?</p>
                            <div className="text-end">
                              <button
                                className="btn btn-sm btn-secondary me-2"
                                onClick={() => setPopoverOpen(null)}
                              >
                                Cancel
                              </button>
                              <button
                                className="btn btn-sm btn-success"
                                onClick={() => {
                                  updateStatus(
                                    `/admin/user/${vendorData._id}/mark-compliant`
                                  );
                                  setPopoverOpen(null);
                                }}
                              >
                                Confirm
                              </button>
                            </div>
                          </PopoverBody>
                        </Popover>

                        <button
                          id={`reject-${vendorData._id}`}
                          className="btn btn-outline-danger btn-sm"
                          onClick={() =>
                            setPopoverOpen(
                              popoverOpen === `reject-${vendorData._id}`
                                ? null
                                : `reject-${vendorData._id}`
                            )
                          }
                        >
                          <FaTimes />{" "}
                          <span className="ms-1 d-none d-md-inline">
                            Non-Compliant
                          </span>
                        </button>

                        <Popover
                          placement="top"
                          isOpen={popoverOpen === `reject-${vendorData._id}`}
                          target={`reject-${vendorData._id}`}
                          toggle={() => setPopoverOpen(null)}
                        >
                          <PopoverBody>
                            <p className="mb-2">
                              Mark this user as non-compliant?
                            </p>
                            <div className="text-end">
                              <button
                                className="btn btn-sm btn-secondary me-2"
                                onClick={() => setPopoverOpen(null)}
                              >
                                Cancel
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => {
                                  updateStatus(
                                    `/admin/user/${vendorData._id}/mark-noncompliant`
                                  );
                                  setPopoverOpen(null);
                                }}
                              >
                                Confirm
                              </button>
                            </div>
                          </PopoverBody>
                        </Popover>
                      </div>
                    </div>
                  </div>

                  <hr />

                  {/* Sections: Purchase Orders, Sales Orders, Inventory */}
                  <div className="row gx-3 gy-3">
                    <div className="col-12 col-md-4">
                      <div className="section-card p-3 h-100 border rounded">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <h6 className="mb-0">Purchase Orders</h6>
                          <div
                            id={`po-${vendorData._id}`}
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              openDetailModal(
                                `/vendors/${vendorData._id}/purchase-orders`,
                                "Vendor Purchase Order Details",
                                "purchaseCol"
                              )
                            }
                          >
                            <FaEye />
                          </div>
                        </div>
                        <small className="text-muted">
                          Quick overview & actions
                        </small>
                        <Tooltip
                          isOpen={tooltipOpen[`po-${vendorData._id}`]}
                          target={`po-${vendorData._id}`}
                          toggle={() => toggleTooltip(`po-${vendorData._id}`)}
                        >
                          Purchase Order Detail
                        </Tooltip>

                        <div className="mt-3 d-flex gap-2 flex-wrap">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() =>
                              downloadFile(
                                `/admin/vendors/${vendorData._id}/purchase-orders`,
                                "Purchase Orders"
                              )
                            }
                          >
                            Download CSV
                          </button>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                              openDetailModal(
                                `/vendors/${vendorData._id}/purchase-orders`,
                                "Vendor Purchase Order Details",
                                "purchaseCol"
                              )
                            }
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="col-12 col-md-4">
                      <div className="section-card p-3 h-100 border rounded">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <h6 className="mb-0">Sales Orders</h6>
                          <div
                            id={`so-${vendorData._id}`}
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              openDetailModal(
                                `/vendors/${vendorData._id}/sales-orders`,
                                "Vendor Sales Order Details",
                                "salesCol"
                              )
                            }
                          >
                            <FaEye />
                          </div>
                        </div>
                        <small className="text-muted">
                          Orders sold to customers
                        </small>
                        <Tooltip
                          isOpen={tooltipOpen[`so-${vendorData._id}`]}
                          target={`so-${vendorData._id}`}
                          toggle={() => toggleTooltip(`so-${vendorData._id}`)}
                        >
                          Sales Order Detail
                        </Tooltip>

                        <div className="mt-3 d-flex gap-2 flex-wrap">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() =>
                              downloadFile(
                                `/admin/vendors/${vendorData._id}/sales-orders`,
                                "Sales Orders"
                              )
                            }
                          >
                            Download CSV
                          </button>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                              openDetailModal(
                                `/vendors/${vendorData._id}/sales-orders`,
                                "Vendor Sales Order Details",
                                "salesCol"
                              )
                            }
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="col-12 col-md-4">
                      <div className="section-card p-3 h-100 border rounded">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <h6 className="mb-0">Inventory Details</h6>
                          <div
                            id={`inv-${vendorData._id}`}
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              openDetailModal(
                                `/vendors/${vendorData._id}/inventory`,
                                "Vendor Inventory Details",
                                "inventoryCol"
                              )
                            }
                          >
                            <FaEye />
                          </div>
                        </div>
                        <small className="text-muted">
                          Stock & availability
                        </small>
                        <Tooltip
                          isOpen={tooltipOpen[`inv-${vendorData._id}`]}
                          target={`inv-${vendorData._id}`}
                          toggle={() => toggleTooltip(`inv-${vendorData._id}`)}
                        >
                          Inventory Detail
                        </Tooltip>

                        <div className="mt-3 d-flex gap-2 flex-wrap">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() =>
                              downloadFile(
                                `/admin/vendors/${vendorData._id}/inventory`,
                                "Inventory"
                              )
                            }
                          >
                            Download CSV
                          </button>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() =>
                              openDetailModal(
                                `/vendors/${vendorData._id}/inventory`,
                                "Vendor Inventory Details",
                                "inventoryCol"
                              )
                            }
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr />

                  {/* Bottom row: Extra actions / Notes */}
                  <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mt-3 gap-3">
                    <div style={{ minWidth: 0 }}>
                      <div className="small text-muted">Vendor ID</div>
                      <div className="fw-semibold mb-2">{vendorData._id}</div>
                      {vendorData?.companyName && (
                        <>
                          <div className="small text-muted">Company</div>
                          <div className="mb-2">{vendorData.companyName}</div>
                        </>
                      )}
                      {vendorData?.address && (
                        <>
                          <div className="small text-muted">Address</div>
                          <div className="mb-2">{vendorData.address}</div>
                        </>
                      )}
                    </div>

                    <div className="d-flex gap-2">
                      {/* <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => {
                          // example additional action (keeps parity with previous actions)
                          toast.info("You clicked an extra action");
                        }}
                      >
                        More Actions
                      </button> */}

                      <button
                        className="btn btn-primary btn-sm"
                        onClick={downloadDocuments}
                      >
                        Download Document
                      </button>

                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          getVendor();
                        }}
                      >
                        Refresh
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-5">No user found</div>
              )}
            </CardBody>
          </Card>

          <ApiModal
            showModal={showModal}
            setShowModal={setShowModal}
            modalData={modalData}
          />
        </Container>
      </div>
    </React.Fragment>
  );
};

export default VendorDetailPage;
