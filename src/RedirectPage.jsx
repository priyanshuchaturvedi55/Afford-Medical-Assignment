import React, { useEffect, useState } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
import { Typography, Container, Alert, Button } from '@mui/material'
import * as service from './shortenerService'
import { useLogger } from './LoggingProvider'

export default function RedirectPage() {
  const { shortcode } = useParams()
  const { dispatch } = useLogger()
  const [status, setStatus] = useState('checking')
  const [record, setRecord] = useState(null)

  useEffect(() => {
    async function run() {
      dispatch({ type: 'REDIRECT_ATTEMPT', payload: { shortcode } })
      const rec = service.getByShortcode(shortcode)
      if (!rec) {
        setStatus('not_found'); dispatch({ type: 'REDIRECT_NOT_FOUND', payload: { shortcode } }); return
      }
      if (Date.now() > rec.expiry) {
        setStatus('expired'); dispatch({ type: 'REDIRECT_EXPIRED', payload: rec }); return
      }
      // increment click and redirect
      service.incrementClick(shortcode)
      dispatch({ type: 'REDIRECT_SUCCESS', payload: rec })
      setRecord(rec)
      // small delay so user sees message; then redirect
      setStatus('redirecting')
      setTimeout(() => {
        // real redirect:
        window.location.replace(rec.originalUrl)
      }, 800)
    }
    run()
  }, [shortcode])

  if (status === 'checking') {
    return <Container sx={{ mt: 4 }}><Typography>Checking shortcode…</Typography></Container>
  }
  if (status === 'not_found') {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">Shortcode not found.</Alert>
        <Button component={RouterLink} to="/" sx={{ mt: 2 }}>Go home</Button>
      </Container>
    )
  }
  if (status === 'expired') {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="warning">This short URL has expired.</Alert>
        <Button component={RouterLink} to="/" sx={{ mt: 2 }}>Create new</Button>
      </Container>
    )
  }
  if (status === 'redirecting' && record) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="info">Redirecting to {record.originalUrl}…</Alert>
      </Container>
    )
  }
  return null
}
