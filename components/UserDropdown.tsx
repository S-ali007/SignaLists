'use client'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Nav_Items from "@/lib/constant";
import NavItems from "./NavItems";

export function UserDropdown() {
    const router = useRouter();
    const handleSignOut = () => {
        // Perform sign-out logic here (e.g., clear auth tokens, update state)
        // After sign-out, redirect to the homepage
        router.push('/signin');
    }
    const user = { name: "John Doe" ,email: "john.doe@example.com" }; // Replace with actual user data

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>
              {user?.name?.charAt(0) ? user?.name?.charAt(0) : <User />}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="font-medium">{user?.name}</span>
            <span className="text-sm text-muted-foreground">{user?.email}</span>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 text-grey-500" align="start">
        <DropdownMenuLabel>
           <div className="flex relative items-center justify-start space-x-2 p-2">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>
              {user?.name?.charAt(0) ? user?.name?.charAt(0) : <User />}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-start">
            <span className="font-medium">{user?.name}</span>
            <span className="text-sm text-muted-foreground">{user?.email}</span>
          </div>
        </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-gray-600" />
        <DropdownMenuGroup>
           <nav className=" sm:hidden ">
                    {/* NavItems   */}
                    <NavItems/>

                 
                </nav>
        

        </DropdownMenuGroup>
        <DropdownMenuSeparator className="bg-gray-600" />
  
        <DropdownMenuItem onClick={handleSignOut} className="hover:bg-gray-700 cursor-pointer">
          <LogOut className="mr-2 h-4 w-4 hidden sm:block" />
          Sign out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
export default UserDropdown;