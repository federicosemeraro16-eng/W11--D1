import { Container, Form, Spinner, Alert } from "react-bootstrap"
import Annuncio from "./Annuncio.jsx"
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs } from "../redux/jobsSlice.js"
import { useState } from "react"


const MainSearch = () => {
  const [input, setInput] = useState("")


  const dispatch = useDispatch()
  const { items, isLoading, error } = useSelector((state) => state.jobs)


  const submitWork = (e) => {
    e.preventDefault()
    if (input.trim() === "") {
      return
    }

      dispatch(fetchJobs(input))
   
  }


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

      {items.map((work) => (


        <Annuncio annuncio={work} key={work._id}
        />



      ))}
    </Container>
  )
}

export default MainSearch