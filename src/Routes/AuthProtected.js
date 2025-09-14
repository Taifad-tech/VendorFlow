import { Navigate, Route, useLocation } from "react-router-dom";

const AuthProtected = (props) => {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  /*
    redirect is un-auth access protected routes via url
    */

  // if (!userProfile && loading) {
  //   return (
  //     <Navigate to={{ pathname: "/login", state: { from: props.location } }} />
  //   );
  // }
  
  // const adminData = JSON.parse(localStorage.getItem("data"));
  if (!token) {
    return (
      <Navigate to={{ pathname: "/login", state: { from: props.location } }} />
    );
  }

  // Restrict onboarding users to only access /onboard
  if (role === "onBoarding" && location.pathname !== "/onboard") {
    return <Navigate to={{ pathname: "/onboard", state: { from: props.location } }} />;
  }

  if (props.allowedRoles && !props.allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  // if (!localStorage.getItem("token")) {
  //   return (
  //     <Navigate to={{ pathname: "/login", state: { from: props.location } }} />
  //   );
  // }

  return <>{props.children}</>;
};

const AccessRoute = ({ component: Component, ...rest }) => {
  alert("AccessRoute");
  return (
    <Route
      {...rest}
      render={(props) => {
        return (
          <>
            {" "}
            <Component {...props} />{" "}
          </>
        );
      }}
    />
  );
};

export { AuthProtected, AccessRoute };
