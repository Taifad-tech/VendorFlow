import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import toast, { Toaster } from "react-hot-toast";
import bgImage from "../../assets/background/bg-image.png";

const CreateCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [postLoading, setPostLoading] = useState(false);
  const initialValues = {
    name: "",
    description: "",
  };
  const [formValues, setFormValues] = useState(initialValues);

  const fields = [
    {
      name: "name",
      label: "Category Name*",
      type: "text",
      placeholder: "Enter category name",
    },
    {
      name: "description",
      label: "Category Descripiton*",
      type: "text",
      placeholder: "Enter category description",
    },
  ];

  const validationSchema = Yup.object({
    name: Yup.string().min(3).required("Name is required"),
    description: Yup.string().min(12).required("Description  is required"),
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
      setPostLoading(true);
      const response = await request({
        url: "/categories",
        method: "POST",
        data: values,
      });
      if (response) {
        toast.success("Category created successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(
        error?.response?.message ||
          "Failed to create Category. Please try again."
      );
    } finally {
      setPostLoading(false);
    }
  };

  const update = async (values, { resetForm }) => {
    try {
      setPostLoading(true);
      const response = await request({
        url: `/categories/${id}`,
        method: "PUT",
        data: {description:values.description},
      });

      if (response) {
        toast.success("Category Updated successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(
        error?.response?.message ||
          "Failed to update category. Please try again."
      );
    } finally {
      setPostLoading(false);
    }
  };

  const getDetails = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: `/categories/${id}`,
        method: "GET",
      });

      if (response) {
        const { name, description } = response.data;
        setFormValues({
          name,
          description,
        });
      }
    } catch (error) {
      console.error("Error fetching category details:", error);
      navigate("/category-list");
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
      style={{
        marginTop: "120px",
        marginBottom: "80px",
      }}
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
          buttonTitle="Category"
          id={id || ""}
          postLoading={postLoading}
          bgImage={bgImage}
        />
      )}
    </div>
  );
};

export default CreateCategory;
