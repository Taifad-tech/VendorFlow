import { useEffect, useState } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Table,
} from "reactstrap";
import { request } from "../../api/axiosInstance";

const ApiModal = ({ showModal, setShowModal, modalData }) => {
  const { apiUrl, heading, colType } = modalData;
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const getDetail = async () => {
    try {
      setLoading(true);
      const detailResponse = await request({
        url: apiUrl,
        method: "GET",
      });

      const transformedData = tableTransformData(detailResponse);
      setTableData(transformedData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (showModal) {
      getDetail();
    }
  }, [showModal]);

 const tableTransformData = (detailResponse) => {
  let data = [];

  detailResponse.forEach((row) => {
    let obj = {};

    for (let [key, value] of Object.entries(row)) {
      if (Array.isArray(value) && value.length > 0 && typeof value[0] === "object") {
        value.forEach((item, idx) => {
          for (let [innerKey, innerValue] of Object.entries(item)) {
            obj[`${innerKey}`] = innerValue;
          }
        });
      } else if (value && typeof value === "object") {
        for (let [innerKey, innerValue] of Object.entries(value)) {
          obj[`${key}_${innerKey}`] = innerValue;
        }
      } else {
        obj[key] = value;
      }
    }

    data.push(obj);
  });

  return data;
};


  return (
    <Modal
      isOpen={showModal}
      toggle={handleCloseModal}
      centered
      style={{
        maxWidth: "80%",
        height: "80%",
      }}
      contentClassName="custom-modal-content"
    >
      <ModalHeader toggle={handleCloseModal}>{heading}</ModalHeader>
      <ModalBody>
        <div className="table-responsive">
          <div style={{ overflowX: "auto", whiteSpace: "nowrap" }}>
            <Table className="align-middle mb-0">
              <thead className="table-light">
                <tr>
                  {colType.map((item, index) => (
                    <th key={index}>{item.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={colType.length} className="text-center">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : tableData && tableData.length > 0 ? (
                  tableData.map((user) => (
                    <tr key={user._id || Math.random()}>
                      {colType.map((item, index) => (
                        <td key={index}>{user[item.name]}</td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={colType.length} className="text-center">
                      No data found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </div>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" onClick={handleCloseModal}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};
export default ApiModal;
