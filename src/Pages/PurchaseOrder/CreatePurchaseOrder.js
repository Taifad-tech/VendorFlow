import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { request } from "../../api/axiosInstance";
import { useLocation } from "react-router-dom";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import toast, { Toaster } from "react-hot-toast";
import bgImage from '../../assets/background/bg-image.png'

const CreatePurchaseOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { supplierId } = location.state || {};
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

  const [formValues, setFormValues] = useState({
    supplierId: supplierId || "",
    orderNumber: "",
    expectedArrivalDate: "",
    notes: "",
    items: [
      { productId: "", quantity: "", unitPrice: "", supplierLotNumber: "" },
    ],
  });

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

  const getPurchaseOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await request({
        url: `/purchase-order/${id}`,
        method: "GET",
      });

      if (response) {
        const { supplierId, orderNumber, expectedArrivalDate, notes, items } =
          response.data;
        setFormValues({
          supplierId: supplierId?._id || "",
          orderNumber: orderNumber || "",
          expectedArrivalDate: expectedArrivalDate
            ? expectedArrivalDate.slice(0, 10)
            : "",
          notes: notes || "",
          items:
            items?.length > 0
              ? items.map((item) => ({
                  productId: item.productId?._id || "",
                  quantity: item.qty || "",
                  unitPrice: item.unitPrice || "",
                  supplierLotNumber: item.supplierLotNumber || "",
                }))
              : [
                  {
                    productId: "",
                    quantity: "",
                    unitPrice: "",
                    supplierLotNumber: "",
                  },
                ],
        });
      }
    } catch (error) {
      console.error("Error fetching purchase order details:", error);
      navigate("/purchase-order-list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductList();
    getSupplierList();
    if (id) getPurchaseOrderDetails();
  }, [id]);

  const fields = [
    {
      name: "supplierId",
      label: "Supplier*",
      as: "select",
      options: suppliers,
      loading: supplierLoading,
    },
    {
      name: "orderNumber",
      label: "Order Number*",
      type: "text",
      placeholder: "Optional order number",
    },
    {
      name: "expectedArrivalDate",
      label: "Expected Arrival Date",
      type: "date",
    },
    {
      name: "notes",
      label: "Notes",
      type: "textarea",
      placeholder: "Any notes for supplier",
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
        loading: productLoading,
      },
      {
        name: "quantity",
        label: "Quantity*",
        type: "number",
        placeholder: "Enter quantity",
      },
      {
        name: "unitPrice",
        label: "Unit Price*",
        type: "number",
        placeholder: "Enter price",
      },
      {
        name: "supplierLotNumber",
        label: "Supplier Lot #",
        type: "text",
        placeholder: "Enter lot number",
      },
    ],
  };

  const validationSchema = Yup.object({
    supplierId: Yup.string().required("Supplier is required"),
    orderNumber: Yup.string().nullable(),
    expectedArrivalDate: Yup.date().nullable(),
    notes: Yup.string().nullable(),
    items: Yup.array().of(
      Yup.object({
        productId: Yup.string().required("Product is required"),
        quantity: Yup.number()
          .typeError("Quantity must be a number")
          .required("Quantity is required"),
        unitPrice: Yup.number().required("Unit price is required"),
        supplierLotNumber: Yup.string().nullable(),
      })
    ),
  });

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      ...values,
      items: values.items.map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity),
        unitPrice: item.unitPrice ? Number(item.unitPrice) : undefined,
        supplierLotNumber: item.supplierLotNumber || undefined,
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
        url: `/purchase-order`,
        method: "POST",
        data: values,
      });
      if (response) {
        toast.success("purchase order created successfully!");
        resetForm();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create purchase order"
      );
    } finally {
      setPostLoading(false);
    }
  };

  const update = async (values, { resetForm }) => {
    try {
      setPostLoading(true);
      const response = await request({
        url: `/purchase-order/${id}`,
        method: "PUT",
        data: values,
      });
      if (response) {
        toast.success("Purchase order updated successfully!");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update purchase order"
      );
    } finally {
      setPostLoading(false);
    }
  };

  return (
    <div
      style={{ marginTop: "120px", marginBottom: "80px"}}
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
          arrayFields={arrayFields}
          allowAddRow
          allowRemoveRow
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          buttonTitle="Purchase Order"
          id={id || ""}
          postLoading={postLoading}
          enableReinitialize
          bgImage={bgImage}

        />
      )}
    </div>
  );
};

export default CreatePurchaseOrder;
