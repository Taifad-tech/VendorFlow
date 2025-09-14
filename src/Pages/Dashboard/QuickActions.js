import React from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import Score from "../../assets/images/quickactions/addscores.png";
import eliminated from "../../assets/images/quickactions/eliminated.png";
import lock from "../../assets/images/quickactions/lock.png";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();
  return (
    <React.Fragment>
    <h2 className="mb-4 text-dark fw-medium">Quick Actions</h2>
      <Row>
        <Col xl={4} sm={6}>
          <Card>
            <CardBody>
              <div className="user-card  align-items-center p-1 rounded shadow-sm">
                <div className="icon-circle  align-items-center justify-content-center me-3">
                  <img src={Score} alt="User Icon" className="img-fluid" />
                </div>

                <div>
                  <h2 className="mb-1 text-dark fw-medium mt-1">Add Scores</h2>
                  <p className="mb-0  fw-medium">Update weekly contestant scores</p>
                  <button className="btn btn-danger btn-sm mt-2 quick-buttons" onClick={()=>navigate('/weeklyscoreentry')}>
                    Add Scores
                  </button>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl={4} sm={6}>
          <Card>
            <CardBody>
            <div className="user-card  align-items-center p-1 rounded shadow-sm">
                <div className="icon-circle  align-items-center justify-content-center me-3">
                  <img src={eliminated} alt="User Icon" className="img-fluid" />
                </div>

                <div>
                  <h2 className="mb-1 text-dark fw-medium mt-1">Mark Eliminated</h2>
                  <p className="mb-0  fw-medium">Update contestant status</p>
                  <button className="btn btn-danger btn-sm mt-2 quick-buttons"  onClick={()=>navigate('/calendar')}>
                   Update Status
                  </button>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl={4} sm={6}>
          <Card>
            <CardBody>
            <div className="user-card  align-items-center p-1 rounded shadow-sm">
                <div className="icon-circle  align-items-center justify-content-center me-3">
                  <img src={lock} alt="User Icon" className="img-fluid" />
                </div>

                <div>
                  <h2 className="mb-1 text-dark fw-medium mt-1">Lock Picks</h2>
                  <p className="mb-0  fw-medium">Close submissions for current week</p>
                  <button className="btn btn-danger btn-sm mt-2 quick-buttons">
                    Lock Picks
                  </button>
                </div>
              </div>
            </CardBody>
          </Card>
        </Col>

      </Row>
    </React.Fragment>
  );
};

export default QuickActions;
