import { Col, Row, Typography } from 'antd'
const { Title } = Typography
const Hero = () => {
    return (
        <div>

            <div className="container">
                <Row>
                    <Col span={24}>
                        <Title level={1}>
                            Contact Page
                        </Title>
                    </Col>
                    <Col span={24}>
                        <Title level={2}>
                            Hero Section
                        </Title>
                    </Col>
                </Row>
            </div>
        </div>
    )
}

export default Hero