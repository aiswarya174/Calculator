import React from 'react'
import { useParams } from 'react-router-dom'
import { useState,useEffect } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

function ExpandPosts() {
    const {id} = useParams()
    console.log(id);

    const baseUrl = `https://jsonplaceholder.typicode.com/posts/${id}`
    const [post, Setposts] = useState({})
    
        const getData = async () => {
            const response = await fetch(baseUrl)
            console.log(response);
            const postData = await response.json()
            console.log(postData);
            Setposts(postData)
        }
        useEffect(() => {
                getData()
            }, [id])
  return (
    <div>
         
      <Card>
            
          <CardContent>
             <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            {post.body}
          </Typography>
</CardContent>
      </Card>
    </div>
  )
}

export default ExpandPosts