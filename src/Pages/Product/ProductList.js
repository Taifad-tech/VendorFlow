import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Container,
  Popover,
  PopoverBody,
  Table,
  Row,
  Col,
} from "reactstrap";
import { FaTrashAlt, FaEdit } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { request } from "../../api/axiosInstance";

import Breadcrumbs from "../../components/Common/Breadcrumb";
import ModalComp from "../Modal/Modal";

const ProductList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [popovertop, setpopovertop] = useState(null);
  const [supplierProductLoading, setSupplierProductLoading] = useState(false);
  const [selectedData, setSelectedData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
  });

  const deleteRow = async (id) => {
    try {
      const response = await request({
        url: `/product/${id}`,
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
    navigate("/update-product/" + id);
  };

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/product?page=${page}&limit=${pagination.limit}`,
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

  const openSupplierModal = (id) => {
    setShowModal(true);
    getProductForSupplier(id);
  };

  const columns = [
    {
      name: "name",
      label: "Name",
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: "phone",
      label: "Phone",
      selector: (row) => row.phone,
      sortable: true,
    },
    {
      name: "email",
      label: "Email",
      selector: (row) => row.email,
      sortable: true,
    },
  ];

  const getProductForSupplier = async (id) => {
    try {
      setSupplierProductLoading(true);
      const response = await request({
        url: `/supplier-products/for-product/${id}`,
        method: "GET",
      });
      setSelectedData(response.data);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setSupplierProductLoading(false);
    }
  };

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content ">
        <Container fluid>
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Product list" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <h5 className="fw-bold">Products</h5>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>SKU</th>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Category</th>
                      <th>Sell Price</th>
                      <th>Purchase Price</th>
                      <th>Unit</th>
                      <th>Attributes</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="9" className="text-center">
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
                          <td>{item.sku}</td>
                          <td
                            style={{
                              cursor: "pointer",
                              color: "#669fea",
                              textDecoration: "underline",
                            }}
                            className="d-flex align-items-center gap-2"
                            onClick={() => openSupplierModal(item._id)}
                          >
                            {item.name}
                          </td>
                          <td>{item.description}</td>
                          <td>{item.categoryId?.name || "N/A"}</td>
                          <td>{item.defaultSellPrice}</td>
                          <td>{item.defaultPurchasePrice}</td>
                          <td>{item.unit}</td>
                          <td>{item.attributes}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => editRow(item._id)}
                              >
                                <FaEdit />
                              </button>
                              <button
                                id={`Popovertop-${item._id}`}
                                onClick={() =>
                                  setpopovertop(
                                    popovertop === item._id ? null : item._id
                                  )
                                }
                                className="btn btn-outline-danger btn-sm"
                              >
                                <FaTrashAlt />
                              </button>
                              <Popover
                                placement="top"
                                isOpen={popovertop === item._id}
                                target={`Popovertop-${item._id}`}
                                toggle={() =>
                                  setpopovertop(
                                    popovertop === item._id ? null : item._id
                                  )
                                }
                              >
                                <PopoverBody>
                                  <p className="mb-2">
                                    Are you sure you want to delete this
                                    product?
                                  </p>
                                  <div className="text-end">
                                    <button
                                      className="btn btn-sm btn-secondary me-2"
                                      onClick={() => setpopovertop(null)}
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      className="btn btn-sm btn-danger"
                                      onClick={() => {
                                        deleteRow(item._id);
                                        setpopovertop(null);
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
                        <td colSpan="9" className="text-center">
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

        <ModalComp
          selectedData={selectedData}
          supplierProductLoading={supplierProductLoading}
          showModal={showModal}
          setShowModal={setShowModal}
          columns={columns}
          heading={"Products for Supplier"}
        />
      </div>
    </React.Fragment>
  );
};

export default ProductList;
