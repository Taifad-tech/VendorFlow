import React, { useEffect, useState } from "react";
import { Card, CardBody, Col, Row } from "reactstrap";
import Score from "../../assets/images/quickactions/addscores.png";
import contestant from "../../assets/images/recentactivity/contestant.png";
import weekly from "../../assets/images/recentactivity/weekly picks.png";
import userremove from "../../assets/images/recentactivity/user-remove-01-stroke-sharp 1.png";
import lock from "../../assets/images/recentactivity/square-lock-01-stroke-standard 1.png";
import axios from "axios";

const RecentActivity = () => {
  const [data, setData] = useState([]);

  const fetchRecentActivities = async () => {
    try {
      const response = await axios({
        method: "GET",
        url: `${process.env.REACT_APP_BACKENDURL}/admin/getrecentactivity`,
        withCredentials: true,
      });
      console.log(response);
      if (response.status === 200) {
        setData(response.data);
      }
    } catch (error) {
      console.log("error: ", error);
    }
  };

  useEffect(() => {
    fetchRecentActivities();
  }, []);

  return (
    <React.Fragment>
      <h2 className="mb-4 text-dark fw-medium">Recent Activity</h2>

      <Row>
        {data &&
          data.map((item, index) => {
            return (
              <Col key={index} xl={12} sm={8}>
                <Card>
                  <CardBody>
                    <div className="d-flex justify-content-between align-items-center p-3 mb-3">
                      {/* Left Icon + Text */}
                      <div className="d-flex align-items-center">
                        {/* Icon Circle */}
                        <div className="d-flex justify-content-center align-items-center rounded-circle me-3">
                          <img
                            src={Score}
                            alt="User Icon"
                            className="img-fluid"
                          />
                        </div>

                        {/* Message */}
                        <div>
                          <h4 className="mb-1 text-dark fw-medium">
                            Contestant Eliminated
                          </h4>
                          <p className="mb-0  fw-medium">
                            {new Date(
                              item.Eliminated.eliminatedTime
                            ).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {/* Right Eye Icon */}
                      {/* <div>
                        <i className="fas fa-eye text-dark"></i>
                      </div> */}
                    </div>
                  </CardBody>
                </Card>
              </Col>
            );
          })}
      </Row>
    </React.Fragment>
  );
};

export default RecentActivity;
