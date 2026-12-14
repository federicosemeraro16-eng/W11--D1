import { Container, Form,Row,Col } from "react-bootstrap"
import { useState } from "react"
import { baseUrl } from "../config/config"


const MainSearch = () => {
  const [input, setInput] = useState("")
  const [workSearch, setWorkSearch] = useState([])

  const submitWork = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(`${baseUrl}${input}&limit=20`)
      if (!response.ok) {
        throw new Error('Errore nel caricamento dei dati...')
      }
      const data = await response.json();
      setWorkSearch(data.data)
    } catch (error) {
      console.error(`errore: ${error.message}`)
    }


  }

  return (
    <Container as="main">
      <h1>Cerca un lavoro da remoto</h1>

      <Form onSubmit={submitWork}>
        <Form.Control type="text" onChange={(e) => setInput(e.target.value)} value={input}></Form.Control>
      </Form>

      {workSearch.map((work) =>(
        <Row key={work._id}>
          <Col>{work.company_name}</Col>
          <Col>{work.title}</Col>
        </Row>
        
      ))}
    </Container>
  )
}

export default MainSearch