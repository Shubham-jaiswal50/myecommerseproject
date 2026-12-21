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


const Login = () => {

  const navigate = useNavigate();

  const [input, Setinput] = useState({});

  const [error, setError] = useState('');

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
  // LOGIN
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError('');
    setLoading(true);

    try {

      console.log("Login Data:", input);


      // =========================
      // LOGIN API
      // =========================

      const response = await axios.post(
        'http://127.0.0.1:8000/login/',
        input
      );


      console.log(
        "Login Response:",
        response.data
      );


      // =========================
      // GET TOKEN
      // =========================

      const accessToken =
        response.data.access;


      // =========================
      // GET USERNAME
      // =========================

      // const username =
      //   response.data.username;


      // =========================
      // SAVE TOKEN
      // =========================

      localStorage.setItem(
        "access_token",
        accessToken
      );


      // =========================
      // SAVE USERNAME
      // =========================

      // localStorage.setItem(
      //   "username",
      //   username
      // );


      console.log(
        "Token:",
        localStorage.getItem(
          "access_token"
        )
      );


      console.log(
        "Username:",
        localStorage.getItem(
          "username"
        )
      );


      // =========================
      // HOME
      // =========================

      navigate('/');


    }

    catch (error) {

      console.log(
        "Login Error:",
        error.response?.data
      );


      setError(
        error.response?.data?.detail ||
        "Invalid username or password"
      );

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <Container
      fluid
      className="d-flex justify-content-center align-items-center bg-light"
      style={{
        minHeight: '100vh',
        padding: '30px 15px'
      }}
    >

      <Card
        className="shadow border-0 rounded-4"
        style={{
          width: '100%',
          maxWidth: '380px'
        }}
      >

        <Card.Body className="p-4">


          <div className="text-center mb-4">

            <h2 className="fw-bold text-primary mb-2">
              Welcome Back
            </h2>

            <p className="text-muted mb-0">
              Login to your account
            </p>

          </div>


          {error && (

            <Alert
              variant="danger"
              className="py-2"
            >
              {error}
            </Alert>

          )}


          <Form onSubmit={handleSubmit}>


            {/* EMAIL */}

            <Form.Group className="mb-3">

              <Form.Label className="fw-semibold">
                Email Address
              </Form.Label>

              <Form.Control
                type="email"
                name="email"
                placeholder="Enter your email"
                value={input.email || ""}
                onChange={handelinput}
                required
                className="py-2"
              />

            </Form.Group>


            {/* PASSWORD */}

            <Form.Group className="mb-3">

              <Form.Label className="fw-semibold">
                Password
              </Form.Label>

              <Form.Control
                type="password"
                name="password"
                placeholder="Enter your password"
                value={input.password || ""}
                onChange={handelinput}
                required
                className="py-2"
              />

            </Form.Group>


            <Button
              variant="primary"
              type="submit"
              disabled={loading}
              className="w-100 py-2 fw-semibold rounded-3 mt-3"
            >

              {loading
                ? "Logging in..."
                : "Login"
              }

            </Button>


          </Form>


          <div className="text-center mt-4">

            <span className="text-muted">
              New user?{" "}
            </span>

            <Link
              to="/regis"
              className="text-decoration-none fw-semibold"
            >
              New Registration
            </Link>

          </div>


        </Card.Body>

      </Card>

    </Container>

  );

};


export default Login;