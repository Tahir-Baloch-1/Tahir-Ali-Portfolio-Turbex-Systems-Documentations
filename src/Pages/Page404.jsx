import { Box, Typography, Button, Stack, linkClasses } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import React from 'react'
import { Link } from 'react-router'
import { LocalLibraryOutlined } from '@mui/icons-material'

const Page404 = () => {
  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Stack direction={'column'} spacing={2} sx={{ mt: 2, alignItems: 'center' }}>
        <Typography variant='h1' color='primary'>
          404 - Page Not Found
        </Typography>
        <Stack direction={'row'} spacing={2} sx={{mt:2, alignItems:'center'}}>
        <Button variant="contained" LinkComponent={Link} to='/' startIcon={<HomeIcon />}>
          Go Home
        </Button>
        <Button variant="outlined" LinkComponent={Link} to='/Turbex-library'>
         <LocalLibraryOutlined /> Go to Turbex Library
        </Button>
        </Stack>
        
        </Stack>
      </Box>
    </div>
    
  )
}

export default Page404