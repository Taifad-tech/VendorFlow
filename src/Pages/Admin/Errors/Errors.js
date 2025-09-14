import React, { useEffect, useState } from "react";
import { Card, CardBody, Col, Container, Row, Table } from "reactstrap";
import { toast, Toaster } from "react-hot-toast";
import { request } from "../../../api/axiosInstance";
import Breadcrumbs from "../../../components/Common/Breadcrumb";

const Errors = () => {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  const getLogs = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/admin/errors?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });
      if (response) {
        setLogs(response.data.items || []);
        setPagination({
          page: response.data.page,
          limit: response.data.limit,
          total: response.data.total,
        });
      }
    } catch (error) {
      console.error("Error fetching logs", error);
      toast.error("Failed to fetch error logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLogs();
  }, []);

  return (
    <>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor Management" breadcrumbItem="Errors" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <h5 className="fw-bold mb-3">Error Logs</h5>
              <div className="table-responsive">
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Controller</th>
                      <th>Function</th>
                      <th>Error Message</th>
                      <th>User</th>
                      <th>Created At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="5" className="text-center">
                          <div
                            className="spinner-border text-primary"
                            role="status"
                          >
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        </td>
                      </tr>
                    ) : logs.length > 0 ? (
                      logs.map((log) => (
                        <tr key={log._id}>
                          <td>
                            <span className="badge bg-info fs-6 fw-semibold">
                              {log.controller?.length > 100
                                ? log.controller.substring(0, 100) + "..."
                                : log.controller}
                            </span>
                          </td>

                          <td>
                            <span className="badge bg-secondary fs-6 fw-semibold">
                              {log.functionName?.length > 100
                                ? log.functionName.substring(0, 100) + "..."
                                : log.functionName}
                            </span>
                          </td>

                          <td>
                            <span className="badge bg-danger fs-6 fw-semibold text-wrap">
                              {log.errorMessage?.length > 100
                                ? log.errorMessage.substring(0, 100) + "..."
                                : log.errorMessage}
                            </span>
                          </td>

                          <td>
                            <span className="badge bg-dark fs-6 fw-semibold">
                              {log.meta?.userId?.length > 100
                                ? log.meta.userId.substring(0, 100) + "..."
                                : log.meta?.userId || "N/A"}
                            </span>
                          </td>

                          <td>{new Date(log.createdAt).toLocaleString()}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No error logs found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>

              {logs.length > 0 && (
                <Row className="justify-content-end mt-3">
                  <Col lg={6} className="d-flex justify-content-end">
                    <Card className="border-0">
                      <CardBody className="p-2">
                        <ul className="pagination pagination-rounded mb-0" style={{gap:'6px'}}>
                          <li
                            className={`page-item ${
                              pagination.page === 1 ? "disabled" : ""
                            }`}
                          >
                            <button
                              className="page-link"
                              onClick={() => getLogs(pagination.page - 1)}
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
                                pagination.page === index + 1
                                  ? "pagination-active"
                                  : ""
                              }`}
                            >
                              <button
                                className="page-link"
                                onClick={() => getLogs(index + 1)}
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
                              onClick={() => getLogs(pagination.page + 1)}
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
            </CardBody>
          </Card>
        </Container>
      </div>
    </>
  );
};

export default Errors;
