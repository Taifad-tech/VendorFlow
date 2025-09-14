import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Table,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";
import { FaEye } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { request } from "../../api/axiosInstance";
import Breadcrumbs from "../../components/Common/Breadcrumb";

const Purchase = () => {
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 50,
    total: 0,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const toggleModal = (item = null) => {
    setSelectedItem(item);
    setModalOpen(!modalOpen);
  };

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/stock/purchases-enroute?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });

      setTableData(response.data.items);
      setPagination({
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
      });
    } catch (error) {
      toast.error("Error fetching purchases en-route");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList(1);
  }, []);

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Purchases En-route" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <h5 className="fw-bold">Purchases En-route</h5>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Order #</th>
                      <th>Supplier</th>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Remaining Qty</th>
                      <th>Unit Price</th>
                      <th>Expected Arrival</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="8" className="text-center">
                          Loading...
                        </td>
                      </tr>
                    ) : tableData.length > 0 ? (
                      tableData.map((item) => (
                        <tr key={item._id}>
                          <td>{item.orderNumber}</td>
                          <td>{item.supplier?.name}</td>
                          <td>{item.product?.name}</td>
                          <td>{item.product?.sku}</td>
                          <td>{item.remaining}</td>
                          <td>{item.unitPrice?.toFixed(2)}</td>
                          <td>
                            {item.expectedArrivalDate
                              ? new Date(
                                  item.expectedArrivalDate
                                ).toLocaleDateString()
                              : "-"}
                          </td>
                          <td>
                            <button
                              className="btn btn-outline-info btn-sm"
                              onClick={() => toggleModal(item)}
                            >
                              <FaEye />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center">
                          No en-route purchases found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>

          {/* Pagination */}
          {tableData && tableData.length > 0 && (
            <Row className="justify-content-end">
              <Col lg={6} className="d-flex justify-content-end">
                <Card>
                  <CardBody>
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
                        ...Array(Math.ceil(pagination.total / pagination.limit)),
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
                  </CardBody>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </div>

      {/* Modal */}
      <Modal isOpen={modalOpen} toggle={() => toggleModal()}>
        <ModalHeader toggle={() => toggleModal()}>
          Purchase Detail
        </ModalHeader>
        <ModalBody>
          {selectedItem ? (
            <div>
              <p>
                <strong>Order #:</strong> {selectedItem.orderNumber}
              </p>
              <p>
                <strong>Supplier:</strong> {selectedItem.supplier?.name}
              </p>
              <p>
                <strong>Product:</strong> {selectedItem.product?.name}
              </p>
              <p>
                <strong>SKU:</strong> {selectedItem.product?.sku}
              </p>
              <p>
                <strong>Remaining Qty:</strong> {selectedItem.remaining}
              </p>
              <p>
                <strong>Unit Price:</strong>{" "}
                {selectedItem.unitPrice?.toFixed(2)}
              </p>
              <p>
                <strong>Expected Arrival:</strong>{" "}
                {selectedItem.expectedArrivalDate
                  ? new Date(selectedItem.expectedArrivalDate).toLocaleString()
                  : "-"}
              </p>
            </div>
          ) : (
            <p>No details available</p>
          )}
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default Purchase;
