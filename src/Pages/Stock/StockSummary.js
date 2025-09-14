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
import { downloadCSV } from "../../helpers/utils";

const StockSummary = () => {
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
        url: `/stock/summary?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });
      setTableData(response.data.items);
      setPagination({
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
      });
    } catch (error) {
      toast.error("Error fetching stock summary");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList(1);
  }, []);

   const downloadFile = async () => {
      downloadCSV('/stock', 'supplier products', toast)
    };

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Stock Summary" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <div className="d-flex align-items-center justify-content-between">
                <h5 className="fw-bold">Stock</h5>
                {tableData && tableData.length > 0 && <button className="btn btn-primary mb-3" onClick={downloadFile}>
                  Export CSV
                </button>}
              </div>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>SKU</th>
                      <th>Product</th>
                      <th>On Hand</th>
                      <th>Reserved</th>
                      <th>Available</th>
                      <th>In Transit</th>
                      <th>Next ETA</th>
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
                        <tr key={item.productId}>
                          <td>{item.sku}</td>
                          <td>{item.name}</td>
                          <td>{item.onHand}</td>
                          <td>{item.reserved}</td>
                          <td>{item.available}</td>
                          <td>{item.inTransit}</td>
                          <td>
                            {item.nextETA
                              ? new Date(item.nextETA).toLocaleDateString()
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
                          No stock data found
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

      {/* Modal for Detail View */}
      <Modal isOpen={modalOpen} toggle={() => toggleModal()}>
        <ModalHeader toggle={() => toggleModal()}>
          Product Detail
        </ModalHeader>
        <ModalBody>
          {selectedItem ? (
            <div>
              <p>
                <strong>SKU:</strong> {selectedItem.sku}
              </p>
              <p>
                <strong>Name:</strong> {selectedItem.name}
              </p>
              <p>
                <strong>On Hand:</strong> {selectedItem.onHand}
              </p>
              <p>
                <strong>Reserved:</strong> {selectedItem.reserved}
              </p>
              <p>
                <strong>Available:</strong> {selectedItem.available}
              </p>
              <p>
                <strong>In Transit:</strong> {selectedItem.inTransit}
              </p>
              <p>
                <strong>Next ETA:</strong>{" "}
                {selectedItem.nextETA
                  ? new Date(selectedItem.nextETA).toLocaleDateString()
                  : "-"}
              </p>
            </div>
          ) : (
            <p>No product selected</p>
          )}
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};

export default StockSummary;
