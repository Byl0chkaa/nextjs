import Link from "next/link";

export const Menu = () => {
    return (
        <>
            <ul>
                <li>
                    <Link href='/cars'>all cars</Link>
                </li>
                <li>
                    <Link href='/create'>create a new car</Link>
                </li>
            </ul>
            <hr/>
        </>
    );
};