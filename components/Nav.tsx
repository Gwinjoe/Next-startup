import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import next from "@/public/next.svg"
import { auth, signIn, signOut } from '@/auth'

const Navbar = async () => {
  const session = await auth()
  return (
    <header className="bg-white px-5 py-3 ">
      <nav className='flex justify-between items-center text-black'>
        <Link href="/">
          <Image src={next} alt="logo" width={144} height={30} />
        </Link>

        <div className="flex items-center gap-5">
          {session && session?.user ? (
            <>
              <Link href="/startup/create"><span>Create</span></Link>

              <form action={async () => {
                "use server"
                await signOut({ redirectTo: "/" })
              }}>
                <button type="submit">Sign Out</button>
              </form>

              <Link href={`/user/${session?.id}`}>
                <span>{session?.user?.name}</span>
              </Link>
            </>
          ) :
            <form action={async () => {
              "use server"
              await signIn("github")
            }}>
              <button type="submit" className="cursor-pointer">Login</button>
            </form>
          }
        </div>
      </nav>
    </header >
  )
}

export default Navbar
