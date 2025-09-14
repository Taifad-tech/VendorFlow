import { createContext, useContext, useState } from "react";
import { request } from "../api/axiosInstance";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [data, setData] = useState(JSON.parse(localStorage.getItem("data")));
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [isAdminMarkActive, setIsAdminMarkActive] = useState(false);
  const storeDataInLS = (res) => {
    localStorage.setItem("data", JSON.stringify(res.user));
    localStorage.setItem("token", res?.token);
    if (
      res.user.role !== "admin" &&
      res.token &&
      res.user.verified &&
      res.user.isOnBoardingComplete &&
      res.user.active === false
    ) {
      localStorage.setItem("role", "");
      setRole("");
    } else {
      localStorage.setItem("role", res?.user?.role);
      setRole(res?.user?.role);
    }
    setData(res.user);
    setToken(res?.token);
  };

  const loginVendor = async (loginData) => {
    try {
      const res = await request({
        url: `${process.env.REACT_APP_BACKENDURL}/auth/login`,
        method: "POST",
        data: loginData,
      });
      storeDataInLS(res);
      return res;
    } catch (err) {
      throw err;
    }
  };

  const signUpVendor = async (registerData) => {
    localStorage.setItem("email", registerData.email);
    try {
      const res = await request({
        url: `${process.env.REACT_APP_BACKENDURL}/auth/signup`,
        method: "POST",
        data: registerData,
      });
      return res;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const checkStatus = async () => {
    if (
      role !== "admin" &&
      token &&
      data.verified &&
      data.isOnBoardingComplete
    ) {
      try {
        const statusResponse = await request({
          url: "/auth/check-status",
          method: "GET",
        });
        if (statusResponse.isActive) {
          role === "" && setIsAdminMarkActive(true);
          return true;
        } else {
          localStorage.setItem("role", "");
          setRole("");
          return false;
        }
      } catch (error) {
        // do nothing
      }
    }
  };

  let userId = data?._id || null;
  let authorizationToken = token ? `Bearer ${token}` : "";
  let isLoggedIn = !!token;
  let userRole = role || null;
  let userName =
    userRole?.charAt(0).toUpperCase() + userRole?.slice(1).toLowerCase();
  let userInfo = data;

  return (
    <AuthContext.Provider
      value={{
        loginVendor,
        signUpVendor,
        storeDataInLS,
        checkStatus,
        authorizationToken,
        isLoggedIn,
        userId,
        userRole,
        userName,
        isAdminMarkActive,
        userInfo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
