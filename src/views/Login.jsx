import { TextField, Button, Container, Box, Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ setIsAuthenticated }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = () => {
    if (username && password) {
      setIsAuthenticated(true)
      navigate('/')
    } else {
      alert('Completa los campos')
    }
  }

  return (
    <Container maxWidth="sm">
      <Box mt={8} display="flex" flexDirection="column" gap={2}>
        <Typography variant="h4">Login</Typography>

        <TextField
          label="Usuario"
          variant="outlined"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          label="Contraseña"
          type="password"
          variant="outlined"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button variant="contained" onClick={handleLogin}>
          Iniciar sesión
        </Button>
      </Box>
    </Container>
  )
}