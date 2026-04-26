import { useState } from "react"
import { Button, Col, Form, message, Row, Typography } from "antd"
import Input from "antd/es/input/Input"
import { Link, useNavigate } from "react-router-dom"
const { Title } = Typography
let initialState = { firstName: "", email: "", password: "", confirmPassword: "" }
const Register = () => {
    const [state, setState] = useState(initialState)
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const handleChange = (e) => {
        setState({ ...state, [e.target.name]: e.target.value })
    }

    const handleSubmit = () => {

        const { fullName, email, password, confirmPassword } = state;
        const users = JSON.parse(localStorage.getItem('users')) || [];

        if (!fullName || !email || !password || !confirmPassword) {

            return message.error("Please fill form completely");
        }

        if (password.length < 6) {

            return message.error("Please create a strong password");
        }

        if (password !== confirmPassword) {

            return message.error("Password not matched");
        }
        const userExists = users.find((user) => user.email === email);

        if (userExists) {
            message.error("Email already registered");
            navigate("/auth/login")
            return

        }

        setIsLoading(true);

        setTimeout(() => {
            setIsLoading(false);
            users.push(state);
            localStorage.setItem('users', JSON.stringify(users));
            message.success("A new user has been successfully added.");
            navigate("/auth/login")
        }, 1000);


    };

    return (
        <>
            <main className="auth  d-flex justify-content-center align-items-center p-3">
                <div className="card w-100 p-3">
                    <Row>
                        <Col span={24}>
                            <Title>
                                Register
                            </Title>
                        </Col>
                        <Col span={24}>
                            <Form layout="vertical" >
                                <Col span={24}>
                                    <Form.Item label="Full Name" required>
                                        <Input type="text" placeholder="Enter Your Full Name" name="fullName" size="large" onChange={handleChange} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item label="Email" required>
                                        <Input type="text" placeholder="Enter Your Email" name="email" size="large" onChange={handleChange} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item label="Password" required>
                                        <Input.Password type="text" placeholder="Create a Password" name="password" size="large" onChange={handleChange} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Form.Item label="Confirm Password" required>
                                        <Input.Password placeholder="Confirm Your Password" name="confirmPassword" size="large" onChange={handleChange} />
                                    </Form.Item>
                                </Col>
                                <Col span={24}>
                                    <Button type="primary" loading={isLoading} size="large" block onClick={handleSubmit} htmlType="submit">
                                        Submit
                                    </Button>
                                </Col>
                            </Form>
                        </Col>
                        <Link to="/auth/login">Already have an account</Link>

                    </Row>
                </div>
            </main>
        </>
    )
}

export default Register