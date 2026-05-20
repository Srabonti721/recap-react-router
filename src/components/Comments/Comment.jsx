import React from 'react';
import { useNavigate } from 'react-router';

const Comment = ({comment}) => {
    // console.log(comment);
    const navigate = useNavigate()
    const {id,name, email,} = comment;
    return (
    <div>
		<table className="w-full text-xl ">
			<tbody className="border">
				<tr className='flex justify-between px-2'>
					<td className=" py-2 text-wrap">
						<p>{name}</p>
					</td> 
					<td className="py-2 text-blue-900">
						<p>{email}</p>
					</td>
                    <td className='py-2'>
                         <button onClick={()=>navigate(`/comments/${id}`)} className='btn'>Read More</button>         
                    </td>
				</tr>
			</tbody>
		</table>
    </div>


    );
};

export default Comment;