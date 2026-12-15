import { useDispatch, useSelector } from "react-redux"
import { removePreferred } from "../redux/preferredSlice"
import { Container, Row, Col, Button } from "react-bootstrap"

const Preferred = () => {


    const preferiti = useSelector((state) => state.preferred.preferred)
    const dispatch = useDispatch()
    return (
        <Container>
            {preferiti.length === 0 && <p>Nessuna azienda selezionata</p>}
            {
                preferiti.map((item) => (

                    <Row className="border rounded p-3 mt-5 align-items-center mx-0" key={item}>
                        <Col xs={8}>{item}</Col>
                        <Col xs={4} ><Button variant="danger" className='btn btn-rounded me-2 ' onClick={() => dispatch(removePreferred(item))}>Elimina</Button></Col>
                    </Row>

                )
                )
            }
        </Container>


    )
}


export default Preferred