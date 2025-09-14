import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import { request } from "../../api/axiosInstance";
import "./Verification.css";

const Verification = () => {
  const inputsRef = useRef([]);
  const navigate = useNavigate();

  const [code, setCode] = useState(["", "", "", "","",""]);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");

  // Handle form submission
  const handleSubmit = async (fullCode) => {
    try {
        const submissionResponse = await request({
        url: `/auth/verify-otp`,
        method: "POST",
        data: { email: email,otp:fullCode  },
        })
        if(submissionResponse){
          toast.success(submissionResponse.message || 'Verifired Successfully!');
          toast.dismiss();
          setCode(["", "", "", "","",""]);
          navigate('/login');
        }else{
          setCode(["", "", "", "","",""]);
          setError(submissionResponse.message || "Invalid OTP");
          inputsRef.current[0].focus();

        }
    } catch (error) {
      toast.error('An error occured. Please try again', {
        style: {
          fontSize: '12px'
        },
        duration: 4000
      })
    }
  };

  const resendCode = async () => {
    try {
      let resendPassword = await request({
        url: `/auth/resend-otp`,
        method: "POST",
        data: { email: email },
      });
      toast.success(resendPassword.message || 'OTP resent successfully')
      setCode(["", "", "", "","",""]);
    } catch (error) {
      toast.error("Error in sending OTP")
      console.error("Error during password reset:", error);
    }
  };

  useEffect(() => {
    let _email = localStorage.getItem("email");
    setEmail(_email);
  }, []);

  // Resend code countdown timer
  useEffect(() => {
    if (isResendDisabled) {
      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsResendDisabled(false);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isResendDisabled]);

  // Handle input change
  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      // Only allow numbers
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      setError("");

      if (value && index < 5) {
        inputsRef.current[index + 1].focus();
      }

      if (newCode.every((digit) => digit !== "")) {
        handleSubmit(newCode.join(""));
      }
    }
  };

  // Handle backspace key
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  // Handle paste
  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text/plain").trim();
    if (/^\d{6}$/.test(pasteData)) {
      const pasteArray = pasteData.split("");
      setCode(pasteArray);
      inputsRef.current[6].focus();
    }
  };

  // Handle resend code
  const handleResendCode = () => {
    setIsResendDisabled(true);
    setError("");
    // Add your resend logic here
    // Example: resendVerificationCode().then(...)
  };

  return (
    <div className="login-container">
      <Toaster />
      <div className="login-card">
        <h1 className="login-title">Verify code </h1>
        <p className="login-subtitle">
          An authentication code has been sent to your email.
        </p>

        <div className="code-inputs">
          {code.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              ref={(el) => (inputsRef.current[index] = el)}
              autoFocus={index === 0}
              inputMode="numeric"
              pattern="[0-9]*"
              className={error ? "error" : ""}
            />
          ))}
        </div>
        <button
          type="submit"
          className="login-button form-group"
          onClick={() => handleSubmit(code.join(""))}
        >
          Verify
        </button>
        <div className="login-links">
          <p>
            Didn’t receive a code?{" "}
            <button
              onClick={handleResendCode}
              disabled={isResendDisabled}
              className={isResendDisabled ? "disabled" : ""}
              style={{ border: 'none', borderRadius:'4px' }}
            >
              {isResendDisabled ? (
                `Resend code in ${resendTimer}s`
              ) : (
                <p className="mt-3" onClick={resendCode}>Resend code</p>
              )}
            </button>
          </p>
        </div>
        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  );
};

export default Verification;
