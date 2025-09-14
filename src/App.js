import React from "react";
import Routes from "./Routes/index";
// import appBackground from "./assets/images/bg.jpg";
import { Toaster } from "react-hot-toast";
import "./assets/scss/theme.scss";
import { useAuth } from "./store/auth";
import { useNavigate } from "react-router-dom";

function App() {
  const {userRole, checkStatus } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    userRole && userRole !== 'admin' && (async () => {
      const result = await checkStatus();
      if (!result) {
        navigate('/inactive');
      }
    })();
  }, []);

  // React.useEffect(() => {
  //   const prevCssText = document.body.style.cssText;
  //   document.body.style.background = `url(${appBackground}) no-repeat center center fixed`;
  //   document.body.style.backgroundSize = "cover";
  //   document.body.style.backgroundAttachment = "fixed";
  //   return () => {
  //     document.body.style.cssText = prevCssText;
  //   };
  // }, []);

  return (
    <React.Fragment>
      <Toaster />
      <Routes />
    </React.Fragment>
  );
}

export default App;
