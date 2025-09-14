import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Breadcrumbs from "../../components/Common/Breadcrumb";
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
import { request } from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import ModalComp from "../Modal/Modal";

const SupplierList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [popovertop, setpopovertop] = useState(false);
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
        url: `/supplier/${id}`,
        method: "DELETE",
      });
      if (response) {
        toast.success("Supplier deleted successfully!");
        getList();
      }
    } catch (error) {
      console.error("Error", error);
      toast.error("Failed to delete supplier. Please try again.");
    }
  };

  const editRow = (id) => {
    navigate("/update-supplier/" + id);
  };

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/supplier?page=${page}&limit=${pagination.limit}`,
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
        url: `/supplier-products/for-supplier/${id}`,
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
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Supplier list" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <h5 className="fw-bold">Suppliers</h5>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Email</th>
                      <th>Addres</th>
                      <th>Notes</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="6" className="text-center">
                          {" "}
                          <div
                            className="spinner-border text-primary"
                            role="status"
                          >
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : tableData && tableData.length > 0 ? (
                      tableData.map((user) => (
                        <tr key={user._id}>
                          <td
                            style={{
                              cursor: "pointer",
                              color: "#669fea",
                              textDecoration: "underline",
                            }}
                            className="d-flex align-items-center gap-2"
                            onClick={() => openSupplierModal(user._id)}
                          >
                            {user.name}
                          </td>
                          <td>{user.phone}</td>
                          <td>{user.email}</td>
                          <td>{user.address}</td>
                          <td>{user.notes}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={() => editRow(user._id)}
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
                                    Are you sure you want to delete this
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
                                        deleteRow(user._id);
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
                        <td colSpan="6" className="text-center">
                          No suppliers found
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
          heading={"Supplier for Products"}
        />
      </div>
    </React.Fragment>
  );
};

SupplierList.propTypes = {
  events: PropTypes.array,
  categories: PropTypes.array,
  className: PropTypes.string,
  onGetEvents: PropTypes.func,
  onAddNewEvent: PropTypes.func,
  onUpdateEvent: PropTypes.func,
  onDeleteEvent: PropTypes.func,
  onGetCategories: PropTypes.func,
};

export default SupplierList;
