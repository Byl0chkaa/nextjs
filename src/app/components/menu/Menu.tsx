import Link from "next/link";

export const Menu = () => {
    return (
        <>
        <ul>
            <li>
                <Link href='/'>home</Link>
            </li>
            <li>
                <Link href='/users'>about</Link>
            </li>
            <li>
                <Link href='/posts'>contacts</Link>
            </li>
            <li>
                <Link href='/comments'>users</Link>
            </li>
        </ul>
            <hr/>
        </>
    );
};