import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
function Posts() {
    const baseUrl = 'https://jsonplaceholder.typicode.com/posts'
    const [posts, Setposts] = useState([])

    const getData = async () => {
        const response = await fetch(baseUrl)
        console.log(response);
        const postData = await response.json()
        console.log(postData);
        Setposts(postData)

    }
    useEffect(() => {
        getData()
    }, [])

    return (
        <div>{

            posts.length > 0 ? (
                posts.map((item) => (

                    <Card key={item.id} sx={{ minWidth: 275, marginBottom: 2 }}>
                        <CardContent>
                            <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                                Post ID: {item.id}
                            </Typography>

                            <Typography variant="h5" component="div">
                                {item.title}
                            </Typography>

                            <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                                Post by User {item.userId}
                            </Typography>

                            <Typography variant="body2">
                                {item.body.slice(0,100)}
                            </Typography>
                        </CardContent>

                        <CardActions>
                            <Button component={Link} to={`/posts/${item.id}`} size="small">
                                Read More
                            </Button>

                        </CardActions>
                    </Card>

                ))
            ) : "Empty"
        }

        </div>
    )
}

export default Posts
















