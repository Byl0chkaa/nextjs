import IUser from "@/src/models/IUser";
import IPost from "@/src/models/IPost";
import IComment from "@/src/models/IComment";

export const getAllUsers = async (): Promise<IUser[]> => {
   return await fetch('https://jsonplaceholder.typicode.com/users')
        .then(value => value.json())
 }
 export const getUserById = async (id: number): Promise<IUser> => {
    return await fetch('https://jsonplaceholder.typicode.com/users/' + id.toString())
        .then(value => value.json())
 }

 export const getAllPosts = async (): Promise<IPost[]> => {
    return await fetch('https://jsonplaceholder.typicode.com/posts')
        .then(value => value.json())
 }

 export const getPostById = async (id:number): Promise<IPost> => {
    return await fetch('https://jsonplaceholder.typicode.com/posts/' + id.toString())
        .then(value => value.json())
 }

 export const getAllComments = async (): Promise<IComment[]> => {
    return await fetch('https://jsonplaceholder.typicode.com/comments')
        .then(value => value.json())
 }

 export const getCommentById = async (id: number):Promise<IComment> => {
    return await fetch('https://jsonplaceholder.typicode.com/comments/' + id.toString())
        .then(value => value.json())
 }