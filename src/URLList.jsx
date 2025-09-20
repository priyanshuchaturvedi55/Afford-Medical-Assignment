import React, { useState, useEffect } from 'react'
import { Paper, List, ListItem, ListItemText, IconButton, Typography, Box, Button } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import * as service from './shortenerService'
import { Link as RouterLink } from 'react-router-dom'
import { useLogger } from './LoggingProvider'

export default function URLList() {
  const [items, setItems] = useState([])
  const { dispatch } = useLogger()

  function reload() {
    setItems(service.listAll())
  }

  useEffect(() => {
    reload()
  }, [])

  function handleDelete(sc) {
    service.deleteShortcode(sc)
    dispatch({ type: 'DELETE_SHORT', payload: { shortcode: sc } })
    reload()
  }

  if (!items.length) {
    return <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>No shortened URLs yet.</Typography>
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6">Your Shortened URLs</Typography>
      <List>
        {items.map(item => (
          <ListItem
            key={item.shortcode}
            secondaryAction={
              <>
                <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(item.shortcode)}>
                  <DeleteIcon />
                </IconButton>
              </>
            }
          >
            <ListItemText
              primary={<RouterLink to={`/${item.shortcode}`}>{window.location.origin}/{item.shortcode}</RouterLink>}
              secondary={
                <Box>
                  <Typography variant="caption">Expires: {new Date(item.expiry).toLocaleString()}</Typography>
                  {' — '}
                  <RouterLink to={`/stats/${item.shortcode}`}>View stats</RouterLink>
                </Box>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}
