import React from 'react';
import { useLoaderData } from 'react-router';
import Comment from './Comment';

const Comments = () => {
    const comments = useLoaderData()
    return (
        <div>
            <h3>comments{comments.length}</h3>
            <div className="container p-2 mx-auto sm:p-4 border px-2">
                <table className="w-full">
                    <thead>
                        <tr className=" text-xl flex justify-between">
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Details</th>
                        </tr>
                    </thead>
                </table>
            </div>
            <div>
                {
                    comments.map(comment => <Comment key={comment.id} comment={comment}></Comment>)
                }
            </div>
        </div>
    );
};

export default Comments;