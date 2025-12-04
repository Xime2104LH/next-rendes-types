import Link from "next/link"

export const Menu = () => {
  return (
    <menu className="w-72 mx-auto text-center pt-10">
      <ul>
        <li>
          <Link href="/ssr-landing" className="mb-5 p-1 block w-full bg-slate-200 hover:bg-slate-400 rounded">
            SSR (Server Side Rendering)
          </Link>
        </li>
        <li>
          <Link href="/csr-password" className="mb-5 p-1 block w-full bg-slate-200 hover:bg-slate-400 rounded">
            CSR (Client Side Rendering)
          </Link>
        </li>
        <li>
          <Link href="/dr-dynamic" className="mb-5 p-1 block w-full bg-slate-200 hover:bg-slate-400 rounded">
            DR (Dynamic Rendering)
          </Link>
        </li>
      </ul>
    </menu>
  )
}