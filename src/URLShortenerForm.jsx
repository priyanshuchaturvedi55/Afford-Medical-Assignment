import React, { useState } from 'react'
import { Box, TextField, Button, Grid, Alert, InputAdornment } from '@mui/material'
import { isValidUrl } from './helpers'
import * as service from './shortenerService'
import { useLogger } from './LoggingProvider'
import { Link as RouterLink } from 'react-router-dom'

export default function URLShortenerForm() {
  const { dispatch } = useLogger()
  const [originalUrl, setOriginalUrl] = useState('')
  const [validity, setValidity] = useState(30)
  const [custom, setCustom] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  function handleSubmit(e) {
    e?.preventDefault()
    setError(null)
    setResult(null)

    // basic validation
    if (!originalUrl.trim()) {
      setError('Please enter original URL.')
      return
    }
    if (!isValidUrl(originalUrl.trim())) {
      setError('Malformed URL. Include http:// or https://')
      dispatch({ type: 'INVALID_INPUT', payload: { originalUrl } })
      return
    }

    try {
      const rec = service.createShort(originalUrl.trim(), {
        customShortcode: custom.trim() || '',
        validityMinutes: Number(validity) || 30
      })
      setResult(rec)
      setOriginalUrl('')
      setCustom('')
      dispatch({ type: 'CREATE_SHORT', payload: rec })
    } catch (err) {
      if (err.message === 'SHORTCODE_TAKEN') {
        setError('Custom shortcode already in use. Pick another one.')
        dispatch({ type: 'SHORTCODE_COLLISION', payload: { custom } })
      } else if (err.message === 'INVALID_SHORTCODE') {
        setError('Invalid shortcode: alphanumeric, underscore, dash, 3-20 chars.')
        dispatch({ type: 'INVALID_SHORTCODE', payload: { custom } })
      } else {
        setError('Unknown error creating short URL.')
        dispatch({ type: 'ERROR_CREATING', payload: { message: err.message } })
      }
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            label="Enter original URL"
            fullWidth
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            placeholder="https://example.com/page"
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Validity (minutes)"
            type="number"
            fullWidth
            value={validity}
            onChange={(e) => setValidity(e.target.value)}
            InputProps={{
              endAdornment: <InputAdornment position="end">mins</InputAdornment>
            }}
            inputProps={{ min: 1 }}
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Custom shortcode (optional)"
            fullWidth
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            placeholder="abc123"
          />
        </Grid>

        <Grid item xs={12}>
          <Button variant="contained" type="submit">Shorten URL</Button>
        </Grid>

        {result && (
          <Grid item xs={12}>
            <Alert severity="success">
              Original URL: {result.originalUrl} <br />
              Shortcode: <RouterLink to={`/${result.shortcode}`}>/{result.shortcode}</RouterLink> <br />
              Expiry: {new Date(result.expiry).toLocaleString()} <br />
              Clicks: {result.clicks}
            </Alert>
          </Grid>
        )}
      </Grid>
    </Box>
  )
}
