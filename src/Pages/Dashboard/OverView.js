import { useEffect, useState } from "react";
import { Badge, Card, Button, Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";
import { request } from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth";
import toast from "react-hot-toast";

const Supplier = ({selectedVendorId}) => {
  const navigate = useNavigate();
  const { userRole } = useAuth();

  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
  const [loading, setLoading] = useState(false);

  const [selectedItem, setSelectedItem] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  const toggleModal = () => setModalOpen(!modalOpen);

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/stock/summary?page=${page}&limit=${pagination.limit}&id=${selectedVendorId}&role=${userRole}`,
        method: "GET",
      });
      setTableData(response.data.items || []);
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
  }, [selectedVendorId]);

  const handleShowDetails = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const redirectUser = (supplierId)=>{
    navigate('/create-purchase-order', { state: { supplierId } })
  };

  return (
    <>
      <Card className="mt-2 p-4 border-0 shadow-sm">
        <div className="d-flex align-items-center mb-2">
          <h4 className="mb-0 fw-semibold text-dark">Overview</h4>
        </div>
        <p className="mb-4 text-muted">Monitor stock levels and reorder alerts</p>

        {loading ? (
          <div className="text-center py-5">Loading...</div>
        ) : (
          tableData.map((item, idx) => (
            <Card key={idx} className="p-3 border-1 shadow-sm mb-2">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h5 className="mb-1 fw-semibold">{item.productName || item.productId}</h5>
                  <small className="text-muted">Supplier: {item.name}</small>
                  <div className="d-flex gap-3 mt-2">
                    {/* <small className="text-dark">
                      Current: <strong>{item.currentStock}</strong>
                    </small>
                    <small className="text-dark">
                      Reorder At: <strong>{item.reorderLevel}</strong>
                    </small> */}
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 text-end">
                  {item.currentStock < item.reorderLevel && (
                    <Badge color="danger" pill className="py-1">
                      High Priority
                    </Badge>
                  )}
                  <Button color="primary" size="sm" onClick={() => handleShowDetails(item)}>
                    Details
                  </Button>
                  <Button color="primary" size="sm" onClick={() => redirectUser(item._id)}>
                    Create PO
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </Card>

      {/* Details Modal */}
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>
          {selectedItem?.productName || "Details"}
        </ModalHeader>
        <ModalBody>
          {selectedItem ? (
            <>
              <p><strong>SKu:</strong> {selectedItem.sku}</p>
              <p><strong>Supplier:</strong> {selectedItem.name}</p>
              <p><strong>Current Stock:</strong> {selectedItem.available}</p>
              <p><strong>Reorder Level:</strong> {selectedItem.reorderLevel || "N/A"}</p>
            </>
          ) : (
            <p>No details available</p>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModal}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </>
  );
};

export default Supplier;
