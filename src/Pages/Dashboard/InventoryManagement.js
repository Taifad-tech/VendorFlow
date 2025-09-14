import { Badge, Card, Button } from "reactstrap";
import { MdErrorOutline } from "react-icons/md";

const InventoryManagement = () => {
  return (
    <>
      <Card className="mt-2 p-4 border-0 shadow-sm">
        <div className="d-flex align-items-center mb-2">
          <MdErrorOutline size={22} className="me-2" />
          <h4 className="mb-0 fw-semibold text-dark">Inventory Management</h4>
        </div>
        <p className="mb-4 text-muted">Monitor stock levels and reorder alerts</p>

        <Card className="p-3 border-1 shadow-sm">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <h5 className="mb-1 fw-semibold">Organic Tomatoes</h5>
              <small className="text-muted">Supplier: Fresh Valley Farms</small>
              <div className="d-flex gap-3 mt-2">
                <small className="text-dark">Current: <strong>12</strong></small>
                <small className="text-dark">Reorder At: <strong>20</strong></small>
              </div>
            </div>

            <div className="d-flex align-items-center gap-2 text-end">
              <Badge color="danger" pill className="py-1">High Priority</Badge>
              <div className="d-flex align-items-center">
                <Button color="primary" className="ml-1" size="sm">
                  Create PO
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </Card>
    </>
  );
};

export default InventoryManagement;
