import IComment from "@/src/models/IComment";
import {FC} from "react";

interface CommentComponentProps {
    comment: IComment
}

export const CommentComponent:FC<CommentComponentProps> = ({comment}) => {
    return (
        <div>
            <p>Name: {comment.name}</p>
            <p>Comment: {comment.body}</p>
        </div>
    );
};