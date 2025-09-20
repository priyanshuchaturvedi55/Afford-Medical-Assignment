import React, { useEffect, useState } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
import { Container, Alert, Typography, Button, Paper } from '@mui/material'
import * as service from './shortenerService'
import { useLogger } from './LoggingProvider'

export default function StatsPage() {
  const { shortcode } = useParams()
  const { dispatch } = useLogger()
  const [rec, setRec] = useState(null)

  useEffect(() => {
    const r = service.getByShortcode(shortcode)
    setRec(r)
    dispatch({ type: 'VIEW_STATS', payload: { shortcode, rec } })
  }, [shortcode])

  if (!rec) {
    return <Container sx={{ mt: 4 }}><Alert severity="error">Shortcode not found.</Alert>
      <Button component={RouterLink} to="/" sx={{ mt: 2 }}>Go home</Button>
    </Container>
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Statistics for /{rec.shortcode}</Typography>
        <Typography sx={{ mt: 1 }}>Original URL: {rec.originalUrl}</Typography>
        <Typography>Created: {new Date(rec.createdAt).toLocaleString()}</Typography>
        <Typography>Expiry: {new Date(rec.expiry).toLocaleString()}</Typography>
        <Typography>Clicks: {rec.clicks}</Typography>
        <Button component={RouterLink} to="/" sx={{ mt: 2 }}>Back</Button>
      </Paper>
    </Container>
  )
}
