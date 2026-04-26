import { Col, Row, Typography } from 'antd'
const { Paragraph } = Typography
const Footer = () => {
    const year = () => { new Date().getFullYear() }
    return (
        <footer className='bg-info '>
            <div className="container">
                <Row>
                    <Col span={24}>
                        <Paragraph className='m-0 p-1 text-center'>
                            &copy; {year}. All Rights Reserved.                        </Paragraph>
                    </Col>
                </Row>
            </div>
        </footer>
    )
}

export default Footer