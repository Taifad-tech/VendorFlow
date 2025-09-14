import React, { useEffect, useState } from "react";
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Table,
  Modal,
  ModalBody,
  ModalHeader,
} from "reactstrap";
import { FaEye } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { request } from "../../api/axiosInstance";
import Breadcrumbs from "../../components/Common/Breadcrumb";

const SoldHistory = () => {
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
        url: `/stock/sold-history?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });

      setTableData(response.data.items);
      setPagination({
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
      });
    } catch (error) {
      toast.error("Error fetching sold history");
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
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Sold History" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <h5 className="fw-bold">Sold Stock History</h5>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Lot</th>
                      <th>Quantity</th>
                      <th>Date</th>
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
                          <td>{item.productId?.name}</td>
                          <td>{item.productId?.sku}</td>
                          <td>{item.lotId?.lotNumber || "-"}</td>
                          <td>{item.qty}</td>
                          <td>
                            {new Date(item.createdAt).toLocaleDateString()}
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
                        <td colSpan="6" className="text-center">
                          No history found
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

      
      <Modal isOpen={modalOpen} toggle={() => toggleModal()}>
        <ModalHeader toggle={() => toggleModal()}>
          Sold Stock Detail
        </ModalHeader>
        <ModalBody>
          {selectedItem ? (
            <div>
              <p>
                <strong>Product:</strong> {selectedItem.productId?.name}
              </p>
              <p>
                <strong>SKU:</strong> {selectedItem.productId?.sku}
              </p>
              <p>
                <strong>Lot:</strong> {selectedItem.lotId?.lotNumber || "-"}
              </p>
              <p>
                <strong>Quantity:</strong> {selectedItem.qty}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(selectedItem.createdAt).toLocaleString()}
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

export default SoldHistory;
