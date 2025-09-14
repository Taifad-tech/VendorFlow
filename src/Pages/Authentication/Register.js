import { useRef, useState } from "react";
import { Row, Col, CardBody, Card, Alert, Container, Input, Label, Form, FormFeedback } from "reactstrap";
import { useFormik } from "formik";
import { useAuth } from "../../store/auth";
import { useNavigate } from "react-router-dom";

import * as Yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import logolight from '../../assets/images/logo-light.png';
import logodark from '../../assets/images/logo-dark.png';


const Register = () => {
    document.title = "Register";
    const { signUpVendor } = useAuth();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [showMessage, setShowMessage] = useState(false);
    const [showMessageContent, setShowMessageContent] = useState('');

    const validation = useFormik({
        enableReinitialize: true,

        initialValues: {
            name: '',
            email: '',
            phone: '',
            password: '',
            role: 'vendor',
            jobTitle:''
        },
        validationSchema: Yup.object({
            name: Yup.string()
                .required("Please enter your name")
                .min(3, "Name must be at least 3 characters"),

            email: Yup.string()
                .email("Invalid email address")
                .required("Please enter your email"),

            phone: Yup.string()
                .matches(/^[0-9]{10,15}$/, "Phone number must be 10–15 digits")
                .required("Please enter your phone number"),

            jobTitle: Yup.string()
                .required("Please enter job title")
                .min(3, "Name must be at least 3 characters"),

            password: Yup.string()
                .required("Please enter your password")
                .min(6, "Password must be at least 6 characters"),

            role: Yup.string()
                .oneOf(['vendor', 'admin', 'user'], "Invalid role")
                .required("Role is required"),
        }),
        onSubmit: (values) => {
            handleSubmit(values);
        },
    });

    const handleSubmit = async (values) => {
        try {
            setLoading(true);
            let res = await signUpVendor(values);
            if (res) {
                navigate('/verification')
                // setShowMessage(true);
                // setShowMessageContent(
                //     'Your request has been submitted successfully. Please wait for admin approval.'
                // );
                validation.resetForm();
            }
        } catch (error) {
            setShowMessage(false);
            toast.error(error?.response?.data?.error || "Registration failed, please try again."
    );
        } finally {
            setLoading(false);
        }
    };

    const handeRedirect = () => {
        navigate('/login')
    } 

    return (
        <div className="bg-pattern" style={{ height: '100%' }}>
            <Toaster/>
            <div className="bg-overlay"></div>
            <div className="account-pages pt-5">
                <Container>
                    <Row className="justify-content-center">
                        <Col lg={6} md={8} xl={4}>
                            <Card >
                                <CardBody className="p-4">
                                    {/* <div className="text-center">
                                        <Link to="/" className="">
                                            <img src={logodark} alt="" height="24" className="auth-logo logo-dark mx-auto" />
                                            <img src={logolight} alt="" height="24" className="auth-logo logo-light mx-auto" />
                                        </Link>
                                    </div> */}

                                    <h4 className="font-size-18 text-muted text-center mt-2">Free Register</h4>
                                    <Form
                                        className="form-horizontal"
                                        onSubmit={validation.handleSubmit}
                                    >
                                        {showMessage && showMessage ? (
                                            <Alert color="success">
                                                {showMessageContent}
                                            </Alert>
                                        ) : null}
                                        <Row>
                                            <Col md={12}>
                                                <div className="mb-4">
                                                    <Label className="form-label">Name*</Label>
                                                    <Input
                                                        id="name"
                                                        name="name"
                                                        className="form-control"
                                                        placeholder="Enter Name"
                                                        type="name"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.name || ""}
                                                        invalid={
                                                            validation.touched.name && validation.errors.name ? true : false
                                                        }
                                                    />
                                                    {validation.touched.name && validation.errors.name ? (
                                                        <FormFeedback type="invalid"><div>{validation.errors.name}</div></FormFeedback>
                                                    ) : null}
                                                </div>
                                                <div className="mb-4">
                                                    <Label className="form-label">Email*</Label>
                                                    <Input
                                                        id="email"
                                                        name="email"
                                                        className="form-control"
                                                        placeholder="Enter email"
                                                        type="email"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.email || ""}
                                                        invalid={
                                                            validation.touched.email && validation.errors.email ? true : false
                                                        }
                                                    />
                                                    {validation.touched.email && validation.errors.email ? (
                                                        <FormFeedback type="invalid"><div>{validation.errors.email}</div></FormFeedback>
                                                    ) : null}
                                                </div>
                                                <div className="mb-4">
                                                    <Label className="form-label">Phone No*</Label>
                                                    <Input
                                                        id="phone"
                                                        name="phone"
                                                        className="form-control"
                                                        placeholder="Enter Phone Number"
                                                        type="phone"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.phone || ""}
                                                        invalid={
                                                            validation.touched.phone && validation.errors.phone ? true : false
                                                        }
                                                    />
                                                    {validation.touched.phone && validation.errors.phone ? (
                                                        <FormFeedback type="invalid"><div>{validation.errors.phone}</div></FormFeedback>
                                                    ) : null}
                                                </div>
                                                <div className="mb-4">
                                                    <Label className="form-label">Job Title*</Label>
                                                    <Input
                                                        id="jobTitle"
                                                        name="jobTitle"
                                                        className="form-control"
                                                        placeholder="Enter Job Title"
                                                        type="jobTitle"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.jobTitle || ""}
                                                        invalid={
                                                            validation.touched.jobTitle && validation.errors.jobTitle ? true : false
                                                        }
                                                    />
                                                    {validation.touched.jobTitle && validation.errors.jobTitle ? (
                                                        <FormFeedback type="invalid"><div>{validation.errors.jobTitle}</div></FormFeedback>
                                                    ) : null}
                                                </div>
                                                <div className="mb-4">
                                                    <Label className="form-label">Password*</Label>
                                                    <Input
                                                        name="password"
                                                        type="password"
                                                        placeholder="Enter Password"
                                                        onChange={validation.handleChange}
                                                        onBlur={validation.handleBlur}
                                                        value={validation.values.password || ""}
                                                        invalid={
                                                            validation.touched.password && validation.errors.password ? true : false
                                                        }
                                                    />
                                                    {validation.touched.password && validation.errors.password ? (
                                                        <FormFeedback type="invalid"><div>{validation.errors.password}</div></FormFeedback>
                                                    ) : null}
                                                </div>
                                                {/* <div className="form-check">
                                                    <input type="checkbox" className="form-check-input" id="term-conditionCheck" />
                                                    <label className="form-check-label fw-normal" htmlFor="term-conditionCheck">I accept <Link to="#" className="text-primary">Terms and Conditions</Link></label>
                                                </div> */}
                                                <div className="d-grid mt-4">
                                                    <button style={{ backgroundColor: "#669feaff", color: "white" }} disabled={loading}
                                                        className="btn waves-effect waves-light" type="submit">{loading ? 'Registering' : 'Register'}</button>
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
                                                    Login
                                                    </h5>
                                                </div>
                                            </Col>
                                        </Row>
                                    </Form>
                                </CardBody>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
};

export default Register;
