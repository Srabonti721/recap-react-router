import React, { use } from 'react';
import SinglePost from './SinglePost';

const Post = ({postPromise}) => {
    const postData = use(postPromise)

    return (
        <div>
            <h2>post component: {postData.length}</h2>
            <div className='grid lg:grid-cols-3 gap-2'>
                {
                    postData.map(post=><SinglePost key={post.id} post={post}></SinglePost>)
                }
            </div>
        </div>
    );
};

export default Post;