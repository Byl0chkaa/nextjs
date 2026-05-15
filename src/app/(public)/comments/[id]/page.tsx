import React, {FC} from 'react';
import {getCommentById} from "@/src/services/api.service";
import {CommentComponent} from "@/src/app/components/comments/CommentComponent";

type CommentPageProps = {
    params: Promise<{ id: string; }>
}


const CommentPage: FC<CommentPageProps> = async ({params}) => {
    const commentParams = await params;
    const comment = await getCommentById(Number(commentParams.id));
    return (
        <div>
            <CommentComponent comment={comment}/>
        </div>
    );
};

export default CommentPage;