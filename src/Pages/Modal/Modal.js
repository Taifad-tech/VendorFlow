import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Table,
} from "reactstrap";

const ModalComp = ({
  selectedData,
  supplierProductLoading,
  showModal,
  setShowModal,
  columns,
  heading
}) => {
  const handleCloseModal = () => {
    setShowModal(false);
  };
  return (
    <Modal
      isOpen={showModal}
      toggle={handleCloseModal}
      centered
      style={{
        maxWidth: "50%",
        height: "50%",
      }}
      contentClassName="custom-modal-content"
    >
      <ModalHeader toggle={handleCloseModal}>{heading}</ModalHeader>
      <ModalBody>
        <Table className="align-middle mb-0">
          <thead className="table-light">
           <tr>
                {columns.map((item, index) => (
                <th key={index}>{item.label}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            {supplierProductLoading ? (
              <tr>
                <td colSpan="3" className="text-center">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </td>
              </tr>
            ) : selectedData && selectedData.length > 0 ? (
              selectedData.map((user) => (
                <tr key={user._id}>
                  {columns.map((item=>(<th>{user[item.name]}</th>)))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </ModalBody>
      <ModalFooter>
        <Button color="secondary" onClick={handleCloseModal}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};
export default ModalComp;
