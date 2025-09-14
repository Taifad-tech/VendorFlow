import { Badge, Card, Button, Spinner } from "reactstrap";
import { FiUsers } from "react-icons/fi";
import { request } from "../../api/axiosInstance";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth";
import InfiniteScroll from "react-infinite-scroll-component";

const Supplier = ({selectedVendorId}) => {
  const { userRole } = useAuth();
  const [tableData, setTableData] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/supplier?page=${page}&limit=${pagination.limit}&id=${selectedVendorId}&role=${userRole}`,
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

  const redirectUser = (supplierId)=>{
    navigate('/create-purchase-order', { state: { supplierId } })
  } 

  return (
    <>
      <Card className="mt-2 p-4 border-0 shadow-sm">
        <div className="d-flex align-items-center mb-2">
          <FiUsers size={22} className="me-2" />
          <h4 className="mb-0 fw-semibold text-dark">Supplier</h4>
        </div>
        <p className="mb-4 text-muted">
          Monitor stock levels and reorder alerts
        </p>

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
                <b>No more suppliers</b>
              </p>
            )
          }
          style={{ overflow: "hidden" }}
        >
          {tableData.map((item, idx) => (
            <Card className="p-3 border-1 shadow-sm">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h5 className="mb-1 fw-semibold">{item.name}</h5>
                  <small className="text-muted">
                    Supplier: {item.address}
                  </small>
                  {/* <div className="d-flex gap-3 mt-2">
                    <small className="text-dark">
                      Current: <strong>12</strong>
                    </small>
                    <small className="text-dark">
                      Reorder At: <strong>20</strong>
                    </small>
                  </div> */}
                </div>

                <div className="d-flex align-items-center gap-2 text-end">
                  {/* <Badge color="danger" pill className="py-1">
                    High Priority
                  </Badge> */}
                  <div className="d-flex align-items-center">
                    <Button color="primary" className="ml-1" size="sm" onClick={()=>redirectUser(item._id)}>
                      Create PO
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </InfiniteScroll>
      </Card>
    </>
  );
};

export default Supplier;
