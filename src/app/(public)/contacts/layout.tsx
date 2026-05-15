import {Metadata} from "next";
import React from "react";

export const metadata: Metadata = {title: 'ContactsLayout'}

type Props = { children: React.ReactNode }

const ContactsLayout= ({children}: Props) => {
    return (
        <>
            {children}
        </>
    )
}
export default ContactsLayout;