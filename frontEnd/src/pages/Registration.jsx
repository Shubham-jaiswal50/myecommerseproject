import React, { useState } from 'react';

import {
  Container,
  Card,
  Form,
  Button,
  Alert
} from 'react-bootstrap';

import {
  Link,
  useNavigate
} from 'react-router-dom';

import axios from 'axios';


const Registration = () => {

  const navigate = useNavigate();


  // =========================
  // FORM STATE
  // =========================

  const [input, Setinput] = useState({});


  // =========================
  // ERROR / SUCCESS
  // =========================

  const [error, setError] = useState('');

  const [success, setSuccess] = useState('');

  const [loading, setLoading] = useState(false);


  // =========================
  // INPUT HANDLE
  // =========================

  const handelinput = (e) => {

    let name = e.target.name;

    let value = e.target.value;


    Setinput(values => ({

      ...values,

      [name]: value

    }));

  };


  // =========================
  // FORM SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();


    setError('');

    setSuccess('');


    // =========================
    // PASSWORD CHECK
    // =========================

    if (
      input.password !==
      input.confirm_password
    ) {

      setError(
        "Password and Confirm Password do not match"
      );

      return;

    }


    setLoading(true);


    try {


      // =========================
      // DJANGO AUTH_USER DATA
      // =========================

      const data = {

        first_name: input.first_name,

        last_name: input.last_name,

        username: input.username,

        password: input.password

      };


      console.log(
        "Registration Data:",
        data
      );


      // =========================
      // REGISTRATION API
      // =========================

      const response = await axios.post(

        'http://127.0.0.1:8000/Register/',

        data

      );


      console.log(
        "Registration Response:",
        response.data
      );


      setSuccess(
        "Registration successful!"
      );


      // =========================
      // LOGIN PAGE
      // =========================

      setTimeout(() => {

        navigate('/auth/login');

      }, 1000);


    }

    catch (error) {

      console.log(
        "Registration Error:",
        error.response?.data
      );


      if (error.response?.data) {

        setError(
          JSON.stringify(
            error.response.data
          )
        );

      }

      else {

        setError(
          "Registration failed"
        );

      }

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <Container
    fluid
    className="d-flex justify-content-center bg-light"
    style={{
      minHeight: '100vh',
      paddingTop: '50px',
      paddingBottom: '50px'
    }}
    >

      <Card
        className="shadow border-0 rounded-4"
        style={{
          width: '380px',
          minHeight: 'auto',
          marginTop: '20px',
          marginBottom: '20px'
        }}
      >

        <Card.Body className="p-4 p-md-5">


          {/* =========================
              HEADING
          ========================= */}

          <div className="text-center mb-4">

            <h2 className="fw-bold text-primary mb-2">

              Create Account

            </h2>

            <p className="text-muted mb-0">

              Register yourself to get started

            </p>

          </div>


          {/* =========================
              ERROR
          ========================= */}

          {error && (

            <Alert variant="danger">

              {error}

            </Alert>

          )}


          {/* =========================
              SUCCESS
          ========================= */}

          {success && (

            <Alert variant="success">

              {success}

            </Alert>

          )}


          {/* =========================
              FORM
          ========================= */}

          <Form onSubmit={handleSubmit}>


            {/* =========================
                FIRST + LAST NAME
            ========================= */}

            <div className="row">


              {/* FIRST NAME */}

              <div className="col-md-6">

                <Form.Group className="mb-3">

                  <Form.Label className="fw-semibold">

                    First Name

                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="first_name"
                    placeholder="First name"
                    value={
                      input.first_name || ""
                    }
                    onChange={handelinput}
                    required
                    className="py-2"
                  />

                </Form.Group>

              </div>


              {/* LAST NAME */}

              <div className="col-md-6">

                <Form.Group className="mb-3">

                  <Form.Label className="fw-semibold">

                    Last Name

                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="last_name"
                    placeholder="Last name"
                    value={
                      input.last_name || ""
                    }
                    onChange={handelinput}
                    required
                    className="py-2"
                  />

                </Form.Group>

              </div>

            </div>


            {/* =========================
                USERNAME
            ========================= */}

            <Form.Group className="mb-3">

              <Form.Label className="fw-semibold">

                Username

              </Form.Label>

              <Form.Control
                type="text"
                name="username"
                placeholder="Enter username"
                value={
                  input.username || ""
                }
                onChange={handelinput}
                required
                className="py-2"
              />

            </Form.Group>


            {/* =========================
                PASSWORD
            ========================= */}

            <Form.Group className="mb-3">

              <Form.Label className="fw-semibold">

                Password

              </Form.Label>

              <Form.Control
                type="password"
                name="password"
                placeholder="Enter password"
                value={
                  input.password || ""
                }
                onChange={handelinput}
                required
                className="py-2"
              />

            </Form.Group>


            {/* =========================
                CONFIRM PASSWORD
            ========================= */}

            <Form.Group className="mb-4">

              <Form.Label className="fw-semibold">

                Confirm Password

              </Form.Label>

              <Form.Control
                type="password"
                name="confirm_password"
                placeholder="Confirm password"
                value={
                  input.confirm_password || ""
                }
                onChange={handelinput}
                required
                className="py-2"
              />

            </Form.Group>


            {/* =========================
                REGISTER BUTTON
            ========================= */}

            <Button
              variant="primary"
              type="submit"
              disabled={loading}
              className="w-100 py-2 fw-semibold rounded-3"
            >

              {loading
                ? "Creating Account..."
                : "Create Account"
              }

            </Button>


          </Form>


          {/* =========================
              LOGIN LINK
          ========================= */}

          <div className="text-center mt-4">

            <span className="text-muted">

              Already have an account?{" "}

            </span>

            <Link
              to="/auth/login"
              className="text-decoration-none fw-semibold"
            >

              Login

            </Link>

          </div>


        </Card.Body>

      </Card>

    </Container>

  );

};


export default Registration;