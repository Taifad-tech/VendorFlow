import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import toast, { Toaster } from "react-hot-toast";
import bgImage from '../../assets/background/bg-image.png'

const CreateSupplier = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const initialValues = {
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  };
  const [formValues, setFormValues] = useState(initialValues);

  const fields = [
    {
      name: "name",
      label: "Supplier Name*",
      type: "text",
      placeholder: "Enter supplier name",
    },
    {
      name: "phone",
      label: "Supplier Phone*",
      type: "number",
      placeholder: "Enter supplier phone",
    },
    {
      name: "email",
      label: "Supplier Email*",
      type: "email",
      placeholder: "Enter supplier email",
    },
    {
      name: "address",
      label: "Supplier Address*",
      type: "text",
      placeholder: "Enter supplier address",
    },
    {
      name: "notes",
      label: "Supplier Notes",
      type: "text",
      placeholder: "Enter supplier notes",
    },
  ];

  const validationSchema = Yup.object({
    name: Yup.string().min(3).required("Name is required"),
    email: Yup.string().email().required("Email is required"),
    address: Yup.string().min(10).required("Address is required"),
    phone: Yup.string().min(10).required("Phone is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    if (id) {
      update(values, { resetForm });
    } else {
      add(values, { resetForm });
    }
  };

  const add = async (values, { resetForm }) => {
    try {
      const response = await request({
        url: "/supplier",
        method: "POST",
        data: values,
      });
      if (response) {
        toast.success("Supplier created successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to create supplier. Please try again.");
    }
  };

  const update = async (values, { resetForm }) => {
    try {
      const response = await request({
        url: `/supplier/${id}`,
        method: "PUT",
        data: values,
      });

      if (response) {
        toast.success("Supplier Updated successfully!");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update supplier. Please try again.");
    }
  };

  const getDetails = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: `/supplier/${id}`,
        method: "GET",
      });

      if (response) {
        const { name, phone, email, address, notes } = response.data;
        setFormValues({
          name,
          phone,
          email,
          address,
          notes,
        });
      }
    } catch (error) {
      toast.error('Error in getting details');
      error.dismiss();
      console.error(error);
      navigate("/supplier-list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getDetails();
    }
  }, [id]);

  return (
    <div
      style={{ marginTop: "120px", marginBottom: "80px" }}
      className="container"
    >
      <Toaster/>
      {loading ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "200px" }}
        >
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <DynamicForm
          fields={fields}
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          buttonTitle="Supplier"
          id={id || ""}
          bgImage={bgImage}
        />
      )}
    </div>
  );
};

export default CreateSupplier;
