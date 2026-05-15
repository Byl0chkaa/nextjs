import {getAllComments} from "@/src/services/api.service";

export const CommentsComponent = async() => {
    const comments = await getAllComments();

    return (
        <>
            {
                comments.map((comment) => (<div key={comment.id}><p>{comment.id} ----- {comment.name}</p></div>))
            }
        </>
    );
};