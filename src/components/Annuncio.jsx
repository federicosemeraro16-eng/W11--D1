
import { Row,Col } from 'react-bootstrap'







const Annuncio = ({ company, job }) => {
    return (
        <Row className="border rounded p-3 mb-2 align-items-center mx-0">
            <Col xs={4}>{company}</Col>
            <Col xs={8}>{job}</Col>
        </Row>


    )
}

export default Annuncio