import { useState } from "react";
import { Col, Row } from "reactstrap";
import OverView from "./OverView";
import Supplier from "./Supplier";
import PurchaseOrder from "./PurchaseOrder";

const TabComp = ({selectedVendorId}) => {
  const [tab, setTab] = useState(1);
  const tabs = ["OverView", "Supplier", "Purchase Order"];

  return (
    <>
      <Row className="bg-white p-2 text-center">
        {tabs.map((item, index) => (
          <Col
            key={index}
            xl={4}
            sm={6}
            onClick={() => setTab(index + 1)}
            className={`py-2 cursor-pointer ${
              tab === index + 1 ? "bg-light fw-medium border rounded" : ""
            }`}
          >
            <h6
              className={`mb-0 cursor-pointer ${
                tab === index + 1 ? "fw-medium text-dark" : "fw-normal text-muted"
              }`}
            >
              {item}
            </h6>
          </Col>
        ))}
      </Row>
     {
        tab === 1 ? <OverView selectedVendorId={selectedVendorId}/> : tab === 2 ? <Supplier selectedVendorId={selectedVendorId}/> : <PurchaseOrder selectedVendorId={selectedVendorId}/> 
     }

    </>
  );
};

export default TabComp;
