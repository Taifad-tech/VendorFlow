import { Badge, Card, Button, Spinner, Modal, ModalHeader, ModalBody, Table } from "reactstrap";
import { MdOutlineShoppingCart } from "react-icons/md";
import { request } from "../../api/axiosInstance";
import { useEffect, useState } from "react";
import { useAuth } from "../../store/auth";
import InfiniteScroll from "react-infinite-scroll-component";

const PurchaseOrder = ({selectedVendorId}) => {
  const { userRole } = useAuth();
  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);

  // modal state
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/purchase-order?page=${page}&limit=${pagination.limit}?id=${selectedVendorId}?role=${userRole}`,
        method: "GET",
      });

      setTableData((prev) =>
        page === 1 ? response.data.items : [...prev, ...response.data.items]
      );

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
  }, [selectedVendorId]);

  const fetchMoreData = () => {
    if (tableData.length >= pagination.total) return;
    getList(pagination.page + 1);
  };

  const openModal = (order) => {
    setSelectedOrder(order);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedOrder(null);
  };

  return (
    <>
      <Card className="mt-2 p-4 border-0 shadow-sm">
        <div className="d-flex align-items-center mb-2">
          <MdOutlineShoppingCart size={22} className="me-2" />
          <h4 className="mb-0 fw-semibold text-dark">Purchase Orders</h4>
        </div>
        <p className="mb-4 text-muted">Manage all product and approvals</p>

        <InfiniteScroll
          dataLength={tableData.length}
          next={fetchMoreData}
          hasMore={tableData.length < pagination.total}
          loader={
            <div className="text-center py-2">
              <Spinner size="sm" />
            </div>
          }
          endMessage={
            loading ? (
              <div className="d-flex justify-content-center align-items-center my-3">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <p className="text-center text-muted mt-3">
                <b>No more purchase orders</b>
              </p>
            )
          }
          style={{ overflow: "hidden" }}
        >
          {tableData.map((item) => (
            <Card key={item._id} className="p-3 border-1 shadow-sm mb-2">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h5 className="mb-1 fw-semibold">{item.orderNumber}</h5>
                  <small className="text-muted">
                    Expected Arrival Date:{" "}
                    {new Date(item.expectedArrivalDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </small>

                  <div className="d-flex gap-2 mt-2">
                    <small className="text-dark">
                      {item?.items?.length || 0} items
                    </small>
                    <small className="text-dark">·</small>
                    <small className="text-dark">
                      Due:{" "}
                      {new Date(
                        new Date(item.expectedArrivalDate).setDate(
                          new Date(item.expectedArrivalDate).getDate() + 1
                        )
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </small>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2 text-end">
                  <div className="text-end me-2">
                    <h4 className="fw-semibold mb-1">${item.totalAmount}</h4>
                    <Badge
                      color={
                        item.status === "Approved"
                          ? "dark"
                          : item.status === "Pending"
                          ? "warning"
                          : "secondary"
                      }
                      pill
                      className="py-1 px-2"
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <Button
                    outline
                    color="secondary"
                    size="sm"
                    onClick={() => openModal(item)}
                  >
                    View
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </InfiniteScroll>
      </Card>

      {/* Detail Modal */}
      <Modal isOpen={modalOpen} toggle={closeModal} size="lg">
        <ModalHeader toggle={closeModal}>
          Purchase Order Details
        </ModalHeader>
        <ModalBody>
          {selectedOrder ? (
            <>
              <h5 className="fw-semibold">{selectedOrder.orderNumber}</h5>
              <p className="text-muted mb-2">
                Expected Arrival:{" "}
                {new Date(selectedOrder.expectedArrivalDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <p className="text-muted mb-3">
                Total Amount: <strong>${selectedOrder.totalAmount}</strong>
              </p>
              <p className="text-muted mb-3">
                Status: <Badge
                      color={
                        selectedOrder.status === "Approved"
                          ? "dark"
                          : selectedOrder.status === "Pending"
                          ? "warning"
                          : "secondary"
                      }
                      pill
                      className="py-1 px-2"
                    >
                      {selectedOrder.status}
                    </Badge>
              </p>

              <h6 className="fw-semibold mt-3">Items</h6>
              <Table bordered responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>SKU</th>
                    <th>Qty</th>
                    <th>Received Qty</th>
                    <th>Unit Price</th>
                    <th>Supplier Lot</th>
                    <th>Currency</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items?.length ? (
                    selectedOrder.items.map((itm) => (
                      <tr key={itm._id}>
                        <td>{itm.name}</td>
                        <td>{itm.sku}</td>
                        <td>{itm.qty}</td>
                        <td>{itm.receivedQty}</td>
                        <td>${itm.unitPrice}</td>
                        <td>{itm.supplierLotNumber}</td>
                        <td>{itm.currency}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center text-muted">
                        No items found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </>
          ) : (
            <p className="text-center text-muted">No order selected</p>
          )}
        </ModalBody>
      </Modal>
    </>
  );
};

export default PurchaseOrder;
