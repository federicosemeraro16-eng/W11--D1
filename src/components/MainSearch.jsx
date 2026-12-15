import { Container, Form, Row, Col, Spinner, Alert } from "react-bootstrap"
import { useState } from "react"
import { baseUrl } from "../config/config"
import Annuncio from "./Annuncio.jsx"
import { useSelector } from 'react-redux'



const MainSearch = () => {
  const [input, setInput] = useState("")
  const [workSearch, setWorkSearch] = useState([])
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  // const [preferred, setPreferred] = useState([])

  const submitWork = async (e) => {
    e.preventDefault()
    if (input.trim() === "") {
      return
    }
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${baseUrl}${input}&limit=20`)
      if (!response.ok) {
        throw new Error('Errore nel caricamento dei dati...')
      }
      const data = await response.json();
      setWorkSearch(data.data)
    } catch (error) {
      console.error(`errore: ${error.message}`)
      setError(`${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  // const addPreferred = (annuncio) => {
  //   setPreferred([...preferred, annuncio])
  // }

  const preferiti = useSelector((state) => state.preferred.preferred)
   

  return (
    <Container as="main">
      <h1 className="mt-4">Cerca un lavoro da remoto</h1>

      {isLoading && <Spinner animation="border" role="status">
        <span className="visually-hidden">Loading...</span>
      </Spinner>}

      {error && <Alert variant="danger">
        {error}
      </Alert>}
      <p>Preferiti:{preferiti.length}</p>
      <Form onSubmit={submitWork} className="mb-3">
        <Form.Control type="text" onChange={(e) => setInput(e.target.value)} value={input}></Form.Control>
      </Form>

      {workSearch.map((work) => (


        <Annuncio annuncio={work} key={work._id} 
        />



      ))}
    </Container>
  )
}

export default MainSearch