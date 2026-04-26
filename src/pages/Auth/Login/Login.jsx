import { Button, Col, Form, Input, message, Row, Typography } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const { Title } = Typography;

const Login = () => {
    const initialState = { userEmail: "", userPassword: "" };
    const [state, setState] = useState(initialState);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setState({ ...state, [e.target.name]: e.target.value });
    };

    const handleLogin = () => {
        setIsLoading(true);

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = users.find(
            (user) =>
                user.email === state.userEmail &&
                user.password === state.userPassword
        );

        setTimeout(() => {
            if (!userExists) {
                message.error("Invalid email or password");
                navigate("/auth/register")
            } else {
                message.success(`Welcome ${userExists.fullName}`);
                localStorage.setItem("user" , JSON.stringify(userExists))
                navigate("/dashbord")

            }

            setIsLoading(false);
        }, 1000);
    };

    return (
        <main className="auth d-flex justify-content-center align-items-center p-3">
            <div className="card w-100 p-3">
                <Row>
                    <Col span={24}>
                        <Title>Login</Title>
                    </Col>

                    <Col span={24}>
                        <Form layout="vertical">

                            <Form.Item label="Email" required>
                                <Input
                                    name="userEmail"
                                    size="large"
                                    placeholder="Enter Your Email"
                                    onChange={handleChange}
                                />
                            </Form.Item>

                            <Form.Item label="Password" required>
                                <Input.Password
                                    name="userPassword"
                                    size="large"
                                    placeholder="Enter Your Password"
                                    onChange={handleChange}
                                />
                            </Form.Item>

                            <Button
                                type="primary"
                                loading={isLoading}
                                size="large"
                                block
                                onClick={handleLogin}
                            >
                                Login
                            </Button>

                        </Form>
                    </Col>
                    <Link to="/auth/register">Do not have an account</Link>
                </Row>
            </div>
        </main>
    );
};

export default Login;