import React from 'react';
import { useNavigate } from 'react-router';

const SinglePost = ({ post }) => {
const navigate = useNavigate()
    // console.log(post);

    return (
        <div className=" bg-gray-100 card">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div>
                    <h1 className="text-xl font-semibold">{post.title}</h1>
                    <p className="py-6">{post.body}</p>
                    <button onClick={()=>navigate(`/posts/${post.id}`)} className="btn btn-primary">Get Started</button>
                </div>
            </div>
        </div>
    );
};

export default SinglePost;