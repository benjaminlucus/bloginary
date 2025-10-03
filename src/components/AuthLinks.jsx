import React from 'react'
import Link from 'next/link'

const AuthLinks = () => {
    const status = 'notauth'
    return (
        <div>
            {
                status == 'notauth' ? (
                    <>
                        <Link href='/login'>Login</Link>
                    </>
                ) : (
                    <div className='flex gap-5'>
                        <Link href='/write'>Write</Link>
                        <span>Logout</span>
                    </div>
                )
            }
        </div>
    )
}

export default AuthLinks