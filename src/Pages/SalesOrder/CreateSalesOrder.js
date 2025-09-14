import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import toast from "react-hot-toast";
import bgImage from '../../assets/background/bg-image.png'

const CreateSalesOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [postLoading, setPostLoading] = useState(false);

  const [products, setProducts] = useState([
    { value: "", label: "Select Product" },
  ]);

  const [formValues, setFormValues] = useState({
    orderNumber: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    notes: "",
    items: [{ productId: "", qty: "", unitPrice: "" }],
  });

  const getProductList = async () => {
    try {
      const response = await request({ url: "/product", method: "GET" });
      setProducts([
        { value: "", label: "Select Product" },
        ...response.data.items.map((p) => ({ value: p._id, label: p.name })),
      ]);
    } catch (error) {
      console.error("Error fetching products", error);
    }
  };

const getSaleOrderDetails = async () => {
  try {
    setLoading(true);
    const response = await request({
      url: `/sales-order/${id}`,
      method: "GET",
    });
  console.log(response);
  
    if (response) {

      setFormValues({
        orderNumber: response.data.orderNumber || "",
        customerName: response.data.customer.name || "",
        customerEmail: response.data.customer.email || "",
        customerPhone: response.data.customer.phone || "",
        notes: response.data.notes || "",
        items:
          response.data.items?.length > 0
            ? response.data.items.map((item) => ({
                productId: item.productId || "",
                qty: item.qty || "",
                unitPrice: item.unitPrice || "",
              }))
            : [
                {
                  productId: "",
                  qty: "",
                  unitPrice: "",
                },
              ],
      });
    }
  } catch (error) {
    console.error("Error fetching sales order details:", error);
    navigate("/sales-order-list");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    getProductList();
    if (id) getSaleOrderDetails();
  }, [id]);

  const fields = [
    {
      name: "orderNumber",
      label: "Order Number",
      type: "text",
      placeholder: "Optional order number",
    },
    {
      name: "customerName",
      label: "Customer Name*",
      type: "text",
      placeholder: "Enter customer name",
    },
    {
      name: "customerEmail",
      label: "Customer Email",
      type: "email",
      placeholder: "Enter customer email",
    },
    {
      name: "customerPhone",
      label: "Customer Phone",
      type: "text",
      placeholder: "Enter phone",
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: "Any notes for order",
    },
  ];

  const arrayFields = {
    name: "items",
    label: "Items",
    fields: [
      {
        name: "productId",
        label: "Product*",
        as: "select",
        options: products,
      },
      {
        name: "qty",
        label: "Quantity*",
        type: "number",
        placeholder: "Enter quantity",
      },
      {
        name: "unitPrice",
        label: "Unit Price",
        type: "number",
        placeholder: "Enter price (optional)",
      },
    ],
  };

  const validationSchema = Yup.object({
    orderNumber: Yup.string().nullable(),
    customerName: Yup.string().required("Customer name is required"),
    customerEmail: Yup.string().email("Invalid email").nullable(),
    customerPhone: Yup.string().nullable(),
    notes: Yup.string().nullable(),
    items: Yup.array().of(
      Yup.object({
        productId: Yup.string().required("Product is required"),
        qty: Yup.number()
          .typeError("Quantity must be a number")
          .required("Quantity is required"),
        unitPrice: Yup.number().nullable(),
      })
    ),
  });

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      orderNumber: values.orderNumber || undefined,
      customer: {
        name: values.customerName,
        email: values.customerEmail || undefined,
        phone: values.customerPhone || undefined,
      },
      notes: values.notes || undefined,
      items: values.items.map((item) => ({
        productId: item.productId,
        qty: Number(item.qty),
        unitPrice: item.unitPrice ? Number(item.unitPrice) : undefined,
      })),
    };

    if (id) {
      update(payload, { resetForm });
    } else {
      add(payload, { resetForm });
    }
  };

  const add = async (values, { resetForm }) => {
    try {
      setPostLoading(true);
      const response = await request({
        url: `/sales-order`,
        method: "POST",
        data: values,
      });

      if (response) {
        toast.success("Sales order created successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create sales order"
      );
    } finally {
      setPostLoading(false);
    }
  };

  const update = async (values, { resetForm }) => {
    try {
      setPostLoading(true);
      const response = await request({
        url: `/sales-order`,
        method: "PUT",
        data: values,
      });

      if (response) {
        toast.success("Sales order updated successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update sales order"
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
          arrayFields={arrayFields}
          allowAddRow
          allowRemoveRow
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          buttonTitle="Sales Order"
          postLoading={postLoading}
          enableReinitialize
                    bgImage={bgImage}

        />
      )}
    </div>
  );
};

export default CreateSalesOrder;
