import {getAllPosts} from "@/src/services/api.service";

export const PostsComponent = async () => {
    const posts = await getAllPosts();

    return (
        <>
            {
                posts.map((post) => (<div key={post.id}><p>{post.id} ----- {post.title}</p></div>))
            }
        </>
    );
};