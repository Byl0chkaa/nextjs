import {getAllPosts} from "@/src/services/api.service";
import Link from "next/link";

export const PostsComponent = async () => {
    const posts = await getAllPosts();

    return (
        <>
            {
                posts.map((post) => (<div key={post.id}>
                    <Link href={'/posts/'+post.id.toString()}><p>{post.id}. {post.title}</p></Link>
                </div>))
            }
        </>
    );
};