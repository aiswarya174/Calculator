import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
function LandingPage() {
  return (
    <div>
        <h2 className='text-center'>Which page do you want to visit?</h2>
        <Stack spacing={2} direction="row">
      <Link to={'/calculator'}>
      <Button variant="contained" className='ms-5'>Calculator</Button>
      </Link>
      <Link to={'/posts'}>
      <Button variant="contained" className='text-center'>Posts</Button>
      </Link>
    </Stack>
    </div>
  )
}

export default LandingPage