import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import toast, { Toaster } from "react-hot-toast";
import bgImage from '../../assets/background/bg-image.png'

const AddProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [postLoading, setPostLoading] = useState(false);
  const [categories, setCategories] = useState([
    { value: "", label: "Select Category" },
  ]);
  const [categoryLoading, setCategoryLoading] = useState(false);

  const initialValues = {
    sku: "",
    name: "",
    description: "",
    categoryId: "",
    defaultSellPrice: "",
    defaultPurchasePrice: "",
    unit: "",
    attributes: "",
  };
  const [formValues, setFormValues] = useState(initialValues);
  const getCategories = async () => {
    try {
      setCategoryLoading(true);
      const response = await request({
        url: "/categories",
        method: "GET",
      });
      setCategories([
        { value: "", label: "Select Category" },
        ...response.data.items.map((cat) => ({
          value: cat._id,
          label: cat.name,
        })),
      ]);
      setCategoryLoading(false);
    } catch (error) {
      console.error("Error fetching categories", error);
    }
  };

  const getProductDetails = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: `/product/${id}`,
        method: "GET",
      });

      if (response) {
        const {
          sku,
          name,
          description,
          categoryId,
          defaultSellPrice,
          defaultPurchasePrice,
          unit,
          attributes,
        } = response.data;

        setFormValues({
          sku: sku || "",
          name: name || "",
          description: description || "",
          categoryId: categoryId._id || "",
          defaultSellPrice: defaultSellPrice || "",
          defaultPurchasePrice: defaultPurchasePrice || "",
          unit: unit || "",
          attributes: attributes || "",
        });
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
      navigate("/product-list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) getProductDetails();
  }, [id]);

  useEffect(() => {
    getCategories();
  }, []);

  const fields = [
    {
      name: "sku",
      label: "SKU*",
      type: "text",
      placeholder: "Enter product SKU",
    },
    {
      name: "name",
      label: "Product Name*",
      type: "text",
      placeholder: "Enter product name",
    },
    {
      name: "description",
      label: "Product Description*",
      type: "text",
      placeholder: "Enter product description",
    },
    {
      name: "categoryId",
      label: "Category*",
      as: "select",
      options: categories,
      placeholder: "Select category",
      loading: categoryLoading,
    },
    {
      name: "defaultSellPrice",
      label: "Default Sell Price*",
      type: "number",
      placeholder: "Enter selling price",
    },
    {
      name: "defaultPurchasePrice",
      label: "Default Purchase Price*",
      type: "number",
      placeholder: "Enter purchase price",
    },
    {
      name: "unit",
      label: "Unit*",
      type: "text",
      placeholder: "Enter product unit (e.g. pcs, kg, box)",
    },
    {
      name: "attributes",
      label: "Attributes",
      type: "text",
      placeholder: "Enter product attributes (optional)",
    },
  ];

  const validationSchema = Yup.object({
    sku: Yup.string().required("SKU is required"),
    name: Yup.string().min(3).required("Name is required"),
    description: Yup.string().min(10).required("Description is required"),
    categoryId: Yup.string().required("Category is required"),
    defaultSellPrice: Yup.number()
      .typeError("Must be a number")
      .required("Sell Price is required"),
    defaultPurchasePrice: Yup.number()
      .typeError("Must be a number")
      .required("Purchase Price is required"),
    unit: Yup.string().required("Unit is required"),
    attributes: Yup.string().nullable(),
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
        url: "/product",
        method: "POST",
        data: values,
      });
      if (response) {
        toast.success("Product added successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add product. Please try again.");
      console.error("Error:", error);
    } finally {
      setPostLoading(false);
    }
  };

  const update = async (values, { resetForm }) => {
    try {
      setPostLoading(true);
      const response = await request({
        url: `/product/${id}`,
        method: "PUT",
        data: values,
      });

      if (response) {
        toast.success("Product updated successfully!");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update product. Please try again.");
      console.error("Error:", error);
    } finally {
      setPostLoading(false);
    }
  };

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
          buttonTitle="Product"
          id={id || ""}
          postLoading={postLoading}
          enableReinitialize
          bgImage={bgImage}
        />
      )}
    </div>
  );
};

export default AddProduct;
