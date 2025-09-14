import React, { useEffect, useState } from "react";
import UsePanel from "./UserPanel";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import TabComp from "./TabComp";

import { Container } from "reactstrap";
import { useAuth } from "../../store/auth";
import { request } from "../../api/axiosInstance";

const Dashboard = () => {
  document.title = "Dashboard | Vendor flow";
    const { userRole } = useAuth();
    const [vendor, setVendor] = useState([]);
    const [selectedVendorId, setSelectedVendorId] = useState("");
    const [vendorListloading, setVendorListLoading] = useState(false);
  
     const getList = async () => {
      try {
        setVendorListLoading(true);
        const response = await request({
          url: `/admin/users`,
          method: "GET",
        });
        setSelectedVendorId(response[0]._id);
        setVendor((prev) => [
          ...prev,
          ...response.map((item) => ({
            label: item.name,
            value: item._id,
          })),
        ]);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setVendorListLoading(false);
      }
    };
  
    useEffect(() => {
      if(userRole === 'admin'){
        getList();
      }
    }, []);
  
   

  return (
    <React.Fragment>
      <div className="page-content">
        <Container fluid={true}>
          <Breadcrumbs title="Vendor flow" breadcrumbItem="Dashboard" />
          <UsePanel vendor={vendor} selectedVendorId={selectedVendorId} vendorListloading={vendorListloading} setSelectedVendorId ={setSelectedVendorId}/>
          <TabComp selectedVendorId={selectedVendorId}/>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
