import IPost from "@/src/models/IPost";
import {FC} from "react";

interface PostComponentProps {
    post: IPost
}

export const PostComponent:FC<PostComponentProps> = ({post}) => {
    return (
        <div>
            <p>Title: {post.title}</p>
            <p>Post: {post.body}</p>
        </div>
    );
};