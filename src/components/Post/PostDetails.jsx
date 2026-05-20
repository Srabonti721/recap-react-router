import React, { use } from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const PostDetails = () => {
    const {userId} = useParams()
    console.log(userId);
    
    const navigate = useNavigate()
    const post = useLoaderData()
    console.log(post);
    
    return (
        <div className='border p-5'>
            <h3>{post.body}</h3>
            <button onClick={()=>navigate(-1)} className='btn my-3'>Back</button>
        </div>
    );
};

export default PostDetails;