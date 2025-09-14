import { useNavigate } from 'react-router-dom';
import { Button, Card, CardBody } from 'reactstrap'
import { useAuth } from '../../store/auth';
import { useEffect } from 'react';

const Active = () => {
  const {isAdminMarkActive, checkStatus } = useAuth();
  const navigate = useNavigate();  
  const logout = () =>{
    localStorage.clear();
    navigate('/login');
  }

  useEffect(()=>{checkStatus()},[])

  return (
      <div
      className="page-content"
      style={{
        backgroundColor: "white",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <div className="container-fluid" style={{ backgroundColor: "transparent" }}>
        <div className="row">
          <div className="col-12">
            <div className="page-title-box d-sm-flex align-items-center justify-content-between">
              <h4 className="mb-sm-0 font-size-18" style={{ color: "black" }}>
                Status
              </h4>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <Card style={{ backgroundColor: "transparent", border: "none" }}>
              <CardBody className="text-center p-5">
                <h5
                  className="mb-4"
                  style={{ color: "black", fontWeight: "bold" }}
                >
                  Your Current Status is {isAdminMarkActive ? 'Active, Admin mark you Active, but you need to logged in again' : 'In-Active'}. 
                </h5>
               { isAdminMarkActive && <Button onClick={logout}>Logout</Button>}
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Active