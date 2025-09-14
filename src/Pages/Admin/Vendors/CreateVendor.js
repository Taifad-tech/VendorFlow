import React from "react";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";

const CreateVendor = () => {
  const fields = [
    { name: "name", label: "Full Name", type: "text", placeholder: "Enter name" },
    { name: "email", label: "Email", type: "email", placeholder: "Enter email" },
    { name: "password", label: "Password", type: "password", placeholder: "Enter password" },
    { name: "phone", label: "Phone", type: "number", placeholder: "Enter phone numbwe" },
  ];

  const initialValues = {
    name: "",
    email: "",
    password: "",
    phone:null
  };

  const validationSchema = Yup.object({
    name: Yup.string().min(3).required("Name is required"),
    email: Yup.string().email().required("Email is required"),
    password: Yup.string().min(6).required("Password is required"),
    phone: Yup.string().min(10).required("Phone is required"),
  });

  const handleSubmit = (values) => {
    console.log("Form Submitted:", values);
  };

  return (
    <div style={{marginTop:'120px', marginBottom:'80px'}} className="container">
      <h3>Add Vendor</h3>
      <DynamicForm
        fields={fields}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default CreateVendor;
