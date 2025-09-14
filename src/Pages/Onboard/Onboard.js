import React, { useState } from "react";
import * as Yup from "yup";
import DynamicForm from "../DynamicForm/DynamicForm";
import { request } from "../../api/axiosInstance";
import toast from "react-hot-toast";
import bgImage from "../../assets/background/bg-image.png";
import { useEffect } from "react";
import { useAuth } from "../../store/auth";

const Onboard = () => {
  document.title = "Onboarding";
  const { storeDataInLS } = useAuth();
  const [postLoading, setPostLoading] = useState(false);
  const [isVerifiedCompleted, setVerifiedCompleted] = useState(false);

  const initialValues = {
    companyName: "",
    companyAddress: "",
    companyContact: "",
    taxId: "",
    businessLicenseNumber: "",
    website: "",
    industry: "",
    companySize: "",
    yearsInBusiness: "",
    annualRevenueRange: "",
    businessType: "",
    businessDocument: null,
    // businessDescription: "",
    // references: "",
    // complianceRequirements: "",
    // accountType: "",
    // accessPermissions: "",
    termsAccepted: false,
    privacyPolicyAccepted: false,
    backgroundCheckConsent: false,
  };

  const fields = [
    {
      name: "companyName",
      label: "Company Name*",
      type: "text",
      placeholder: "Enter company name",
    },
    {
      name: "companyAddress",
      label: "Company Address*",
      type: "text",
      placeholder: "Enter address",
    },
    {
      name: "companyContact",
      label: "Company Contact*",
      type: "text",
      placeholder: "Enter contact number",
    },
    {
      name: "taxId",
      label: "Tax ID",
      type: "text",
      placeholder: "Enter Tax ID",
    },
    {
      name: "businessLicenseNumber",
      label: "Business License Number",
      type: "text",
      placeholder: "Enter license number",
    },
    {
      name: "website",
      label: "Website",
      type: "text",
      placeholder: "Enter website",
    },
    {
      name: "industry",
      label: "Industry",
      type: "text",
      placeholder: "Enter industry",
    },
    {
      name: "companySize",
      label: "Company Size",
      type: "text",
      placeholder: "e.g. 50-100 employees",
    },
    {
      name: "yearsInBusiness",
      label: "Years in Business",
      type: "number",
      placeholder: "Enter years",
    },
    {
      name: "annualRevenueRange",
      label: "Annual Revenue Range",
      type: "text",
      placeholder: "e.g. $1M - $5M",
    },
    {
      name: "businessType",
      label: "Business Type",
      type: "text",
      placeholder: "Enter type",
    },
    {
      name: "documentPath",
      label: "Business Document",
      type: "file",
      placeholder: "Upload document",
    },
    // {
    //   name: "businessDescription",
    //   label: "Business Description",
    //   type: "textarea",
    //   placeholder: "Describe your business",
    // },
    // {
    //   name: "references",
    //   label: "References",
    //   type: "textarea",
    //   placeholder: "Enter references",
    // },
    // {
    //   name: "complianceRequirements",
    //   label: "Compliance Requirements",
    //   type: "textarea",
    //   placeholder: "List compliance requirements",
    // },
    // {
    //   name: "accountType",
    //   label: "Account Type",
    //   type: "text",
    //   placeholder: "Enter account type",
    // },
    // {
    //   name: "accessPermissions",
    //   label: "Access Permissions",
    //   type: "text",
    //   placeholder: "Enter permissions",
    // },
    { name: "termsAccepted", label: "Accept Terms*", type: "checkbox" },
    {
      name: "privacyPolicyAccepted",
      label: "Accept Privacy Policy*",
      type: "checkbox",
    },
    {
      name: "backgroundCheckConsent",
      label: "Background Check Consent*",
      type: "checkbox",
    },
  ];

  const validationSchema = Yup.object({
    companyName: Yup.string().required("Company name is required"),
    companyAddress: Yup.string().required("Address is required"),
    companyContact: Yup.string().required("Contact is required"),
    taxId: Yup.string().nullable(),
    businessLicenseNumber: Yup.string().nullable(),
    website: Yup.string().url("Invalid URL").nullable(),
    industry: Yup.string().nullable(),
    companySize: Yup.string().nullable(),
    yearsInBusiness: Yup.number().nullable(),
    annualRevenueRange: Yup.string().nullable(),
    documentPath: Yup.mixed()
      .required("A business document is required")
      .test("fileSize", "File size is too large (max 5MB)", (value) => {
        return value && value.size <= 5 * 1024 * 1024;
      })
      .test("fileType", "Unsupported file format", (value) => {
        return (
          value &&
          ["application/pdf", "image/jpeg", "image/png"].includes(value.type)
        );
      }),
    // businessType: Yup.string().nullable(),
    // businessDescription: Yup.string().nullable(),
    // references: Yup.string().nullable(),
    // complianceRequirements: Yup.string().nullable(),
    // accountType: Yup.string().nullable(),
    accessPermissions: Yup.string().nullable(),
    termsAccepted: Yup.boolean().oneOf([true], "You must accept the terms"),
    privacyPolicyAccepted: Yup.boolean().oneOf(
      [true],
      "You must accept the privacy policy"
    ),
    backgroundCheckConsent: Yup.boolean().oneOf([true], "You must consent"),
  });

  const logout = () => {
    localStorage.removeItem("data");
    localStorage.removeItem("role");
    localStorage.removeItem("token");
    window.location.href = "/login";
    toast.success("Onboarding completed successfully!");
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {

      const formData = new FormData();
      Object.keys(values).forEach(key => {
        if (key === 'documentPath' && values[key]) {
          formData.append('document', values[key]);
        } else if (values[key] !== null && values[key] !== undefined) {
          formData.append(key, values[key]);
        }
      })
      setPostLoading(true);
      const response = await request({
        url: "/auth/onboarding",
        method: "POST",
        data: formData,
      });

      if (response) {
        resetForm();
        checkStatus();
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.error || "Failed to complete onboarding"
      );
    } finally {
      setPostLoading(false);
    }
  };

  const checkStatus = async () => {
    try {
      const statusResponse = await request({
        url: "/auth/check-status",
        method: "GET",
      });
      if (statusResponse.isActive) {
        storeDataInLS(statusResponse);
        window.location.href = "/dashboard";
      } else {
        setVerifiedCompleted(statusResponse.verified);
      }
    } catch (error) {
      // do nothing
    }
  };

  useEffect(() => {
    checkStatus();
  }, []);

  return (
    <div
      style={{ marginTop: "120px", marginBottom: "80px" }}
      className="container"
    >
      {isVerifiedCompleted ? (
        <div
          className="relative h-[60vh] flex items-center justify-center"
          style={{
            backgroundColor: "white",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg max-w-2xl text-center">
            <h4 className="text-black text-xl md:text-2xl font-semibold leading-relaxed py-4">
              Your account has been successfully verified. Currently, your
              status is <span className="text-yellow-400">Inactive</span>. You
              will be notified once it is approved by the admin.
            </h4>
          </div>
        </div>
      ) : (
        <DynamicForm
          fields={fields}
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          buttonTitle="Complete Onboarding"
          postLoading={postLoading}
          bgImage={bgImage}
          onBoard={true}
        />
      )}
    </div>
  );
};

export default Onboard;
