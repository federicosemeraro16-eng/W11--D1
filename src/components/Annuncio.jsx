
import { Row,Col, Button } from 'react-bootstrap'
import { FaRegStar,FaStar } from 'react-icons/fa'







const Annuncio = ({annuncio,addPreferred,preferred}) => {

    
    return (
        <Row className="border rounded p-3 mb-2 align-items-center mx-0">
            <Col xs={4} ><Button variant="link" className='p-0 me-2' onClick={() =>addPreferred(annuncio)}>{preferred.some((item)=>item._id === annuncio._id)?<FaStar/>:<FaRegStar/>}</Button>{annuncio.company_name}</Col>
            <Col xs={8}>{annuncio.title}</Col>
        </Row>


    )
}

export default Annuncio