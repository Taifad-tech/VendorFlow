// import React from 'react';
// import PropTypes from 'prop-types';
// import withRouter from "../components/Common/withRouter";

// const NonAuthLayout = (props) => {
//   return (
    
//     <React.Fragment>{props.children}</React.Fragment>
//   );
// };

// NonAuthLayout.propTypes = {
//   children: PropTypes.any,
//   location: PropTypes.object
// };

// export default withRouter(NonAuthLayout);


import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

const NonAuthLayout = (props) => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const adminData = JSON.parse(localStorage.getItem("data"));

    if (token && adminData.isAdmin) {
      // Redirect to a protected route, e.g., dashboard
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  return <React.Fragment>{props.children}</React.Fragment>;
};

NonAuthLayout.propTypes = {
  children: PropTypes.any,
};

export default NonAuthLayout;
