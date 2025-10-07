import Link from "next/link";
import Image from "next/image";

const Header = () => {
    return (
        <header className={"sticky top-0 header"}>
            <div className="container header-wrapper">
                <Link href={"/"}>
                    <Image  src={"/assets/icons/logo.svg"} alt={"logo"}  width={140} height={32} className={"h-8 w-auto cursor-pointer"} />
                </Link>
                <nav className="navbar navbar-default">

                    <ul className="navbar-nav flex gap-2 w-full justify-center align-center max-w-[600px] ">
                        {/*nav items*/}
                        <Link href="/">
                            Home
                        </Link>
                        <Link href="/">
                            Home
                        </Link>
                        <Link href="/">
                            Home
                        </Link>

                    </ul>

                </nav>
            </div>
        </header>
    )
}
export default Header
