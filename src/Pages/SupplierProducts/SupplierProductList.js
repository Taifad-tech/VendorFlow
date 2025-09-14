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
} from "reactstrap";
import { FaTrashAlt, FaEdit } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import { downloadCSV } from "../../helpers/utils";

import Breadcrumbs from "../../components/Common/Breadcrumb";
const SupplierProductList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [popovertop, setpopovertop] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
  });

  const deleteRow = async (id) => {
    try {
      const response = await request({
        url: `/supplier-products/${id}`,
        method: "DELETE",
      });
      if (response) {
        toast.success("Product deleted successfully!");
        getList();
      }
    } catch (error) {
      console.error("Error", error);
      toast.error("Failed to delete product. Please try again.");
    }
  };

  const editRow = (id) => {
    navigate("/update-supplier-products/" + id);
  };

  const getList = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: "/supplier-products",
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
    getList();
  }, []);

  const downloadFile = async () => {
    downloadCSV('/supplier-products', 'supplier products', toast)
  };

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs
            title="Vendor flow"
            breadcrumbItem="Supplier Product list"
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
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>SKU</th>
                      <th>Supplier Name</th>
                      <th>Product Name</th>
                      <th>Lead Days</th>
                      <th>Purchase Price</th>
                      <th>Order Qty</th>
                      <th>currency</th>
                      <th>Active</th>
                      <th>Actions</th>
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
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : tableData && tableData.length > 0 ? (
                      tableData.map((item) => (
                        <tr key={item._id}>
                          <td>{item.supplierSku}</td>
                          <td>{item.supplierId.name}</td>
                          <td>{item.productId.name}</td>
                          <td>{item.leadTimeDays}</td>
                          <td>{item.minOrderQty}</td>
                          <td>{item.purchasePrice}</td>
                          <td>{item.currency}</td>
                          <td>
                            {item.active ? (
                              <span className="badge bg-success">Active</span>
                            ) : (
                              <span className="badge bg-secondary">
                                Inactive
                              </span>
                            )}
                          </td>

                          <td>
                            <div className="d-flex gap-2">
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => editRow(item._id)}
                              >
                                <FaEdit />
                              </button>
                              <button
                                id="Popovertop"
                                onClick={() => {
                                  setpopovertop(!popovertop);
                                }}
                                className="btn btn-outline-danger btn-sm"
                              >
                                <FaTrashAlt />
                              </button>
                              <Popover
                                placement="top"
                                isOpen={popovertop}
                                target="Popovertop"
                                toggle={() => {
                                  setpopovertop(!popovertop);
                                }}
                              >
                                <PopoverBody>
                                  <p className="mb-2">
                                    Are you sure you want to delete this product
                                    supplier?
                                  </p>
                                  <div className="text-end">
                                    <button
                                      className="btn btn-sm btn-secondary me-2"
                                      onClick={() => setpopovertop(false)}
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      className="btn btn-sm btn-danger"
                                      onClick={() => {
                                        deleteRow(item._id);
                                        setpopovertop(false);
                                      }}
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </PopoverBody>
                              </Popover>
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

export default SupplierProductList;
