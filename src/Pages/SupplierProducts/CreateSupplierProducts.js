import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import toast, { Toaster } from "react-hot-toast";
import bgImage from '../../assets/background/bg-image.png'

const CreateSupplierProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [postLoading, setPostLoading] = useState(false);

  const [products, setProducts] = useState([
    { value: "", label: "Select Product" },
  ]);
  const [suppliers, setSuppliers] = useState([
    { value: "", label: "Select Supplier" },
  ]);
  const [productLoading, setProductLoading] = useState(false);
  const [supplierLoading, setSupplierLoading] = useState(false);

  const initialValues = {
    productId: "",
    supplierId: "",
    purchasePrice: "",
    currency: "USD",
    leadTimeDays: "",
    minOrderQty: "",
    supplierSku: "",
    active: false,
  };

  const [formValues, setFormValues] = useState(initialValues);

  const getProductList = async () => {
    try {
      setProductLoading(true);
      const response = await request({ url: "/product", method: "GET" });
      setProducts([
        { value: "", label: "Select Product" },
        ...response.data.items.map((p) => ({ value: p._id, label: p.name })),
      ]);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setProductLoading(false);
    }
  };

  const getSupplierList = async () => {
    try {
      setSupplierLoading(true);
      const response = await request({ url: "/supplier", method: "GET" });
      setSuppliers([
        { value: "", label: "Select Supplier" },
        ...response.data.items.map((s) => ({ value: s._id, label: s.name })),
      ]);
    } catch (error) {
      console.error("Error fetching suppliers", error);
    } finally {
      setSupplierLoading(false);
    }
  };

  const getSupplierProductDetails = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: `/supplier-products/${id}`,
        method: "GET",
      });

      if (response) {
        const {
          productId,
          supplierId,
          purchasePrice,
          currency,
          leadTimeDays,
          minOrderQty,
          supplierSku,
          active,
        } = response.data;
        setFormValues({
          productId: productId?._id || "",
          supplierId: supplierId?._id || "",
          purchasePrice: purchasePrice ?? "",
          currency: currency || "USD",
          leadTimeDays: leadTimeDays ?? "",
          minOrderQty: minOrderQty ?? "",
          supplierSku: supplierSku || "",
          active: active ?? false,
        });
      }
    } catch (error) {
      console.error("Error fetching supplier product details:", error);
      navigate("/supplier-products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductList();
    getSupplierList();
    if (id) getSupplierProductDetails();
  }, [id]);

  const fields = [
    {
      name: "productId",
      label: "Product*",
      as: "select",
      options: products,
      loading: productLoading,
    },
    {
      name: "supplierId",
      label: "Supplier*",
      as: "select",
      options: suppliers,
      loading: supplierLoading,
    },
    {
      name: "purchasePrice",
      label: "Purchase Price*",
      type: "number",
      placeholder: "Enter purchase price",
    },
    {
      name: "currency",
      label: "Currency*",
      type: "text",
      placeholder: "USD",
    },
    {
      name: "leadTimeDays",
      label: "Lead Time (Days)*",
      type: "number",
      placeholder: "Enter lead time in days",
    },
    {
      name: "minOrderQty",
      label: "Minimum Order Qty*",
      type: "number",
      placeholder: "Enter minimum order qty",
    },
    {
      name: "supplierSku",
      label: "Supplier SKU",
      type: "text",
      placeholder: "Optional SKU from supplier",
    },
    {
      name: "active",
      label: "Active",
      type: "checkboxActive",
    },
    
  ];

  const validationSchema = Yup.object({
    productId: Yup.string().required("Product is required"),
    supplierId: Yup.string().required("Supplier is required"),
    purchasePrice: Yup.number()
      .typeError("Must be a number")
      .required("Purchase price is required"),
    currency: Yup.string().required("Currency is required"),
    leadTimeDays: Yup.number()
      .typeError("Must be a number")
      .required("Lead time is required"),
    minOrderQty: Yup.number()
      .typeError("Must be a number")
      .required("Min order qty is required"),
    supplierSku: Yup.string().nullable(),
    active: Yup.boolean(),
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
        url: "/supplier-products",
        method: "POST",
        data: values,
      });
      if (response) {
        toast.success("Supplier product added successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to add supplier product"
      );
    } finally {
      setPostLoading(false);
    }
  };

  const update = async (values, { resetForm }) => {
    try {
      setPostLoading(true);
      const response = await request({
        url: `/supplier-products/${id}`,
        method: "PUT",
        data: values,
      });
      if (response) {
        toast.success("Supplier product updated successfully!");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update supplier product"
      );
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
          buttonTitle="Supplier Product"
          id={id || ""}
          postLoading={postLoading}
          enableReinitialize
          bgImage={bgImage}
        />
      )}
    </div>
  );
};

export default CreateSupplierProduct;
