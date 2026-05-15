import React, {FC} from 'react';
import {getPostById} from "@/src/services/api.service";
import {PostComponent} from "@/src/app/components/posts/PostComponent";

type PostPageProps = {
    params: Promise<{ id: string; }>
}

const PostPage: FC<PostPageProps> = async ({params}) => {
    const postParams = await params;
    const post = await getPostById(Number(postParams.id));
    return (
        <div>
            <PostComponent post={post}/>
        </div>
    );
};

export default PostPage;