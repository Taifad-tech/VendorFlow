import React, { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardBody,
  Container,
  Table,
} from "reactstrap";
import {
  FaSortUp,
  FaSortDown,
  FaSort,
} from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { request } from "../../../api/axiosInstance";
import Breadcrumbs from "../../../components/Common/Breadcrumb";
import { useNavigate } from "react-router-dom";

const VendorList = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
  });


  // fetch users
  const getList = async (page = 1) => {
    try {
      setLoading(true);
      const response = await request({
        url: `/admin/users?page=${page}&limit=${pagination.limit}`,
        method: "GET",
      });
      setUsers(response);
      // setPagination({
      //   page: response.data.page,
      //   limit: response.data.limit,
      //   total: response.data.total,
      // });
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList(1);
  }, []);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sorted = [...users].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setUsers(sorted);
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="ms-1" />;
    return sortConfig.direction === "asc" ? (
      <FaSortUp className="ms-1" />
    ) : (
      <FaSortDown className="ms-1" />
    );
  };

  const filteredData = useMemo(() => {
    if (!searchQuery) return users;
    const q = searchQuery.trim().toLowerCase();
    return users.filter((item) => {
      const name = (item.name || "").toLowerCase();
      const email = (item.email || "").toLowerCase();
      const phone = (item.phone || "").toLowerCase();
      return name.includes(q) || email.includes(q) || phone.includes(q);
    });
  }, [users, searchQuery]);


  const redirectUserDetails = (id) =>{
    navigate(`${id}`)
  }

  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Vendor Management" breadcrumbItem="Vendor List" />
          <Card className="border-0 shadow-sm">
            <CardBody>
              <div className="d-flex align-items-center mb-2">
                <h5 className="fw-bold me-3">Vendors</h5>
                <input
                  type="search"
                  className="form-control form-control-sm border-primary text-primary fw-normal"
                  placeholder="Search by name, email or phone"
                  style={{ maxWidth: "500px", fontSize: "1rem" }}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div
                className="table-responsive"
                style={{ overflowX: "auto", whiteSpace: "nowrap" }}
              >
                <Table className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th
                        onClick={() => handleSort("name")}
                        style={{ cursor: "pointer" }}
                      >
                        Name {getSortIcon("name")}
                      </th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Verified</th>
                      <th>Active</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="10" className="text-center">
                          <div className="spinner-border text-primary"></div>
                        </td>
                      </tr>
                    ) : filteredData && filteredData.length > 0 ? (
                      filteredData.map((user) => (
                        <tr key={user._id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.phone || "N/A"}</td>
                          <td>{user.role || "User"}</td>
                          <td>{user.verified ? "Yes" : "No"}</td>
                          <td className="text-center">
                            <span
                              className={`badge ${
                                user.active ? "bg-success" : "bg-danger"
                              } fs-6 px-3 py-2`}
                            >
                              {user.active ? "Yes" : "No"}
                            </span>
                          </td>
                          <td>
                             <button
                                className="btn btn-primary mb-3 btn-sm"
                                onClick={() => redirectUserDetails(user._id)}
                              >
                                Detail
                              </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="10" className="text-center">
                          No users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default VendorList;
