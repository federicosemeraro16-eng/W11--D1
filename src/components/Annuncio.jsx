
import { Row, Col, Button } from 'react-bootstrap'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { useSelector, useDispatch } from 'react-redux'
import { addPreferred, removePreferred } from '../redux/preferredSlice'







const Annuncio = ({ annuncio }) => {
    const preferiti = useSelector((state) => state.preferred.preferred)
    const dispatch = useDispatch()
    const isPreferred = preferiti.includes(annuncio.company_name)


    return (
        <Row className="border rounded p-3 mb-2 align-items-center mx-0">
            <Col xs={4} ><Button variant="link" className='p-0 me-2 text-warning' onClick={() => isPreferred ? dispatch(removePreferred(annuncio.company_name)) : dispatch(addPreferred(annuncio.company_name))}>{isPreferred ? <FaStar /> : <FaRegStar />}</Button>{annuncio.company_name}</Col>
            <Col xs={8}>{annuncio.title}</Col>
        </Row>


    )
}

export default Annuncio