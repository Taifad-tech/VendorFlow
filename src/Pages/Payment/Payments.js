import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { request } from "../../api/axiosInstance";
import { Card, CardBody, Button, Spinner } from "reactstrap";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../store/auth";

const Payments = () => {
  const location = useLocation();
  const { userInfo } = useAuth();
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [subscription, setSubscription] = useState(null);
  const subscriptionId = "sub_test_1234567890";

  const checkout = async () => {
    try {
      setLoading(true);
      const checkoutResponse = await request({
        url: `/auth/checkout`,
        method: "POST",
      });
      if (checkoutResponse?.url) {
        window.open(checkoutResponse.url, "_blank");
      }
    } catch (error) {
      toast.error("Error in checkout!");
    } finally {
      setLoading(false);
    }
  };

  const getSubscription = async () => {
    try {
      setLoading(true);
      const sub = await request({
        url: `/auth/:${subscription}`,
        method: "GET",
      });
      if (sub) {
        setSubscription(sub);
      }
    } catch (error) {
      toast.error("Error fetching subscription!");
    } finally {
      setLoading(false);
    }
  };

  const cancelSubscription = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel your subscription? This action cannot be undone."
    );
    if (!confirmed) return;

    try {
      setLoading(true);
      await request({
        url: `/auth/${subscription}`,
        method: "DELETE",
      });
      toast.success("Subscription canceled at period end.");
      getSubscription();
    } catch (error) {
      toast.error("Error canceling subscription!");
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = async () => {
    if (!subscription?.id) {
      toast.error("No subscription found!");
      return;
    }
    try {
      const response = await request({
        url: `/admin/download-inovice/${subscription.id}`,
        method: "GET",
        responseType: "blob",
      });

      const blob = new Blob([response], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `invoice_${subscription.id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Invoice downloaded successfully!");
    } catch (error) {
      toast.error("Error downloading invoice!");
    }
  };

  useEffect(() => {
    if (location.pathname.includes("/subscription/success")) {
      setStatus("success");
      window.history.replaceState({}, document.title, "/payments");
      getSubscription();
    } else if (location.pathname.includes("/subscription/cancel")) {
      setStatus("cancel");
      window.history.replaceState({}, document.title, "/payments");
    } else {
      userInfo.subscriptionStatus !== "trialing" && getSubscription();
    }
  }, [location]);

  return (
    <div
      className="page-content"
      style={{
        backgroundColor: "white",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <div
        className="container-fluid"
        style={{ backgroundColor: "transparent" }}
      >
        <Toaster />
        <div className="row">
          <div className="col-12">
            <div className="page-title-box d-sm-flex align-items-center justify-content-between">
              <h4 className="mb-sm-0 font-size-18" style={{ color: "black" }}>
                Payments
              </h4>
            </div>
          </div>
        </div>

        {/* ✅ Messages */}
        {status === "success" && (
          <blockquote
            style={{
              borderLeft: "5px solid green",
              background: "#fff",
              padding: "15px",
              color: "green",
              fontSize: "16px",
              fontWeight: "500",
              borderRadius: "6px",
              marginBottom: "20px",
            }}
          >
            ✅ Payment successful! Thank you for your purchase.
          </blockquote>
        )}

        {status === "cancel" && (
          <blockquote
            style={{
              borderLeft: "5px solid red",
              background: "#fff",
              padding: "15px",
              color: "red",
              fontSize: "16px",
              fontWeight: "500",
              borderRadius: "6px",
              marginBottom: "20px",
            }}
          >
            ❌ Payment was canceled. Please try again.
          </blockquote>
        )}

        {subscription ? (
          <Card className="mt-4">
            <CardBody>
              <h5 style={{ color: "black" }}>Your Subscription</h5>
              <p>
                <strong>Plan:</strong>{" "}
                {subscription?.items?.data[0]?.price?.product?.name || "N/A"}
              </p>
              <p>
                <strong>Status:</strong> {subscription?.status}
              </p>
              <p>
                <strong>Next Billing Date:</strong>{" "}
                {new Date(
                  subscription?.current_period_end * 1000
                ).toLocaleDateString()}
              </p>
              {!subscription?.cancel_at_period_end && (
                <>
                <Button
                  color="danger"
                  onClick={cancelSubscription}
                  disabled={loading}
                  style={{marginRight:"4px"}}
                >
                  {loading ? <Spinner size="sm" /> : "Cancel Subscription"}
                </Button>
                
                 <Button
                  color="secondary"
                  onClick={downloadInvoice}
                  disabled={loading}
                >
                  Download Invoice
                </Button>
                </>
              )}
              {subscription?.cancel_at_period_end && (
                <p style={{ color: "red" }}>
                  Subscription will end on{" "}
                  {new Date(
                    subscription?.current_period_end * 1000
                  ).toLocaleDateString()}
                </p>
              )}
            </CardBody>
          </Card>
        ) : (
          <div className="row">
            <div className="col-lg-6 mx-auto">
              <Card style={{ backgroundColor: "transparent", border: "none" }}>
                <CardBody className="text-center p-5">
                  <h5
                    className="mb-4"
                    style={{ color: "black", fontWeight: "bold" }}
                  >
                    Make a Payment
                  </h5>
                  <p className="mb-4" style={{ color: "black" }}>
                    Click the button below to proceed with your payment.
                  </p>
                  <Button
                    color="primary"
                    size="lg"
                    onClick={checkout}
                    className="px-5"
                    disabled={loading}
                  >
                    {loading ? <Spinner size="sm" /> : "Checkout"}
                  </Button>
                </CardBody>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;
