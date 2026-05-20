import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const CommentDetails = () => {
    const navigate = useNavigate();
    const comment = useLoaderData();
    console.log(comment);
    
    return (
<div className="max-w-xs rounded-md shadow-md bg-gray-50 text-gray-800">
	<div className="flex flex-col justify-between p-6 space-y-8">
		<div className="space-y-2">
			<h2 className="text-xl font-semibold tracking-wide">{comment.name}</h2>
			<p className="text-gray-800">{comment.body}</p>
		</div>
		<button onClick={()=>navigate(-1)} type="button" className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-violet-600 text-gray-50">Go Back</button>
	</div>
</div>
    );
};

export default CommentDetails;