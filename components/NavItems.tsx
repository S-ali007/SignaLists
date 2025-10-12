'use client'
import { NAV_ITEMS } from "@/lib/constant";
import Link from "next/link"
import { usePathname } from "next/navigation";

const NavItems = () => {
        const pathname :string =usePathname();
    const isActive = (path:string) => {
        if (pathname === '/') {return path === '/';}
        return pathname.startsWith(path) && path !== '/';
    }
  return (
    <ul className="flex flex-col sm:flex-row gap-6 text-lg font-medium">
 {NAV_ITEMS.map((item) => (
      <li key={item.href}>
        <Link href={item.href} className={`hover:text-yellow-500 ${isActive(item.href)}`}>
          {item.label}
        </Link>
        </li>      
    ))}
    
    </ul>
  )
}

export default NavItems