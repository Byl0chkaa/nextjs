import {Metadata} from "next";

export const metadata: Metadata = {title: 'UserLayout metadata'}

type Props = { children: React.ReactNode }

// export const generateMetadata = async ({params}: {params:{id:string}}):Promise<Metadata> => {
//     const {id} = await params;
//     return {
//         title: `User page title ` + id,
//     }
// }

const UserLayout = ({children}: Props) => {
    return (
        <>
            {children}
        </>
    )
}

export default UserLayout;