import React from 'react';

const SinglePost = ({ post }) => {
    console.log(post);

    return (
        <div className=" bg-gray-100 card">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div>
                    <h1 className="text-xl font-semibold">{post.title}</h1>
                    <p className="py-6">{post.body}</p>
                    <button className="btn btn-primary">Get Started</button>
                </div>
            </div>
        </div>
    );
};

export default SinglePost;