import React from "react";
import { Button, Form, FormGroup, Label, Input, Container } from "reactstrap";
import PropTypes from "prop-types";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useAuth } from "../../store/auth";
import toast, { Toaster } from "react-hot-toast";

const ComposeMessage = () => {
  const [announcement, setAnnouncement] = React.useState({
    title: "",
    message: "",
  });

  const { authorizationToken } = useAuth();
  const createAnnounecement = async () => {
    if (!announcement.title || !announcement.message) {
      toast.error("Please fill the all requried fields", {
        style: {
          fontSize: "12px",
        },
        duration: 2000,
      });
      return
    }
    try {
      const res = await fetch(
        "http://localhost:8080/api/v1/notification/createnotification",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: authorizationToken,
          },
          body: JSON.stringify(announcement),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message, {
          style: {
            fontSize: "12px",
          },
          duration: 2000,
        });
      }
      toast.success(data.message, {
        style: {
          fontSize: "12px",
        },
        duration: 2000,
      });
      setAnnouncement({
        title: "",
        message: "",
      });
    } catch (err) {
      toast.error("Error in creating announcement", {
        style: {
          fontSize: "12px",
        },
        duration: 2000,
      });
    }
  };
  const handleChane = (e) => {
    const { name, value } = e.target;
    setAnnouncement({
      ...announcement,
      [name]: value,
    });
  };
  return (
    <React.Fragment>
      <Toaster />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Upzet" breadcrumbItem="Conmpose Message" />

          <Form>
            <FormGroup className="mb-4">
              <Label for="title" className="fw-semibold">
                Title
              </Label>
              <Input
                id="title"
                name="title"
                type="text"
                placeholder="Enter message title"
                style={{ padding: "12px", borderRadius: "4px" }}
                onChange={handleChane}
                value={announcement.title}
              />
            </FormGroup>

            <FormGroup className="mb-4">
              <Label for="message" className="fw-semibold">
                Message
              </Label>
              <Input
                id="message"
                name="message"
                type="textarea"
                rows="6"
                onChange={handleChane}
                value={announcement.message}
                placeholder="Write your Announcement here"
                style={{ padding: "12px", borderRadius: "6px" }}
              />
            </FormGroup>

            <div className="text-end">
              <Button
                color="danger"
                className="px-4 py-2 rounded"
                onClick={createAnnounecement}
              >
                Send now
              </Button>
            </div>
          </Form>
        </Container>
      </div>
    </React.Fragment>
  );
};

ComposeMessage.propTypes = {
  events: PropTypes.array,
  categories: PropTypes.array,
  className: PropTypes.string,
  onGetEvents: PropTypes.func,
  onAddNewEvent: PropTypes.func,
  onUpdateEvent: PropTypes.func,
  onDeleteEvent: PropTypes.func,
  onGetCategories: PropTypes.func,
};

export default ComposeMessage;
