import PropTypes from "prop-types";
import React, { useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

import {
  Row,
  Col,
  CardBody,
  Card,
  Alert,
  Container,
  Form,
  Input,
  FormFeedback,
  Label,
} from "reactstrap";

import { useNavigate } from "react-router-dom";
import withRouter from "../../components/Common/withRouter";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useAuth } from "../../store/auth";
import { useState } from "react";

const Login = () => {
  document.title = "Login";
  const navigate = useNavigate();
  const { loginVendor } = useAuth();
  const [loading, setLoading] = useState(false);

  const validation = useFormik({
    enableReinitialize: true,

    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().required("Please Enter Your Email"),
      password: Yup.string().required("Please Enter Your Password"),
    }),

    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

 const handleSubmit = async (values) => {
  try {
    setLoading(true);
    const res = await loginVendor(values);

    if (!res || !res.user) return;
    const { role, active } = res.user;

    validation.resetForm();

    switch (role) {
      case "admin":
        navigate("/dashboard");
        return;

      case "onBoarding":
        navigate("/onboard");
        return;

      default:
        toast.success("Login Successful");
        toast.dismiss();
        navigate(active ? "/dashboard" : "/inactive");
        return;
    }
  } catch (error) {
    toast.error(
      error?.response?.data?.error || "Login failed, please check your credentials"
    );

    if (error?.response?.data?.verified === false) {
      navigate("/verification");
    }
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    document.body.className = "bg-pattern";
    return function cleanup() {
      document.body.className = "";
    };
  });

  const handeRedirect = () => {
    navigate("/register");
  };

  return (
    <React.Fragment>
      <Toaster />
      <div className="bg-overlay"></div>
      <div className="account-pages my-5 pt-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={6} md={8} xl={4}>
              <Card>
                <CardBody className="p-4">
                  <div>
                    <h4 className="font-size-18 text-muted mt-2 text-center">
                      Welcome Back !
                    </h4>
                    <p className="mb-5 text-center">Sign in to continue.</p>
                    <Form
                      className="form-horizontal"
                      onSubmit={(e) => {
                        e.preventDefault();
                        validation.handleSubmit();
                        return false;
                      }}
                    >
                      <Row>
                        <Col md={12}>
                          <div className="mb-4">
                            <Label className="form-label">Email</Label>
                            <Input
                              name="email"
                              className="form-control"
                              placeholder="Enter email"
                              type="email"
                              onChange={validation.handleChange}
                              onBlur={validation.handleBlur}
                              // value={validation.values.email || ""}
                              invalid={
                                validation.touched.email &&
                                validation.errors.email
                                  ? true
                                  : false
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <Label className="form-label">Password</Label>
                            <Input
                              name="password"
                              value={validation.values.password || ""}
                              type="password"
                              placeholder="Enter Password"
                              onChange={validation.handleChange}
                              onBlur={validation.handleBlur}
                              invalid={
                                validation.touched.password &&
                                validation.errors.password
                                  ? true
                                  : false
                              }
                            />
                            {validation.touched.password &&
                            validation.errors.password ? (
                              <FormFeedback type="invalid">
                                <div> {validation.errors.password} </div>
                              </FormFeedback>
                            ) : null}
                          </div>
                          <div className="d-grid mt-4">
                            <button
                              style={{
                                backgroundColor: "#669feaff",
                                color: "white",
                              }}
                              className="btn waves-effect waves-light"
                              type="submit"
                              disabled={loading}
                            >
                              {loading ? "Logging" : "Log In"}
                            </button>
                          </div>

                          <div className="mt-4 text-center">
                            <h5
                              onClick={handeRedirect}
                              style={{
                                display: "inline-block",
                                padding: "10px 20px",
                                color: "black",
                                cursor: "pointer",
                                fontSize: "12px",
                                fontWeight: "500",
                                transition: "all 0.3s ease",
                              }}
                            >
                              Sign Up
                            </h5>
                          </div>
                        </Col>
                      </Row>
                    </Form>
                  </div>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
};

export default withRouter(Login);

Login.propTypes = {
  history: PropTypes.object,
};
