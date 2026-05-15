import {getAllComments} from "@/src/services/api.service";
import Link from "next/link";

export const CommentsComponent = async() => {
    const comments = await getAllComments();

    return (
        <>
            {
                comments.map((comment) => (<div key={comment.id}>
                    <Link href={'/comments/' +comment.id.toString()}><p>{comment.id}. {comment.name}</p></Link>
                </div>))
            }
        </>
    );
};