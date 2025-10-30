import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";
import MainMenu from "@/components/ui/MainMemu";
import { ModeToggle } from "@/components/ui/mode.toggle";
import Search from "@/components/ui/searchBar";

import { useMeQuery } from "@/redux/modules/auth/auth.api";


import { Link } from "react-router";


function Header() {
    const { data, isError } = useMeQuery(undefined)
    



    return (
        <header className="bg-white dark:bg-black text-gray-900 dark:text-gray-100 mt-4  ">
            {/* Light এ border-none, Dark এ border-white */}
            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 border-b-0 dark:border-b dark:border-white  bg-white relative z-20 ">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <div className="md:flex md:items-center md:gap-12">


                        <Link to="/">  <Logo /></Link>

                    </div>

                    {/* Nav */}
                    <div className="hidden md:block">
                        <nav aria-label="Global">
                            <MainMenu />
                        </nav>
                    </div>

                    {/* Right Buttons */}
                    <div className="flex items-center gap-4">
                        <div className="sm:flex sm:gap-4">
                            <Button asChild variant="outline" className="hidden sm:inline-flex">
                                {data && !isError ?
                                    <Link to={"/me"}>Dashboard</Link>
                                    :
                                    <Link to={"/login"}>Login</Link>
                                }
                            </Button>

                            <Search />


                            <div className="hidden sm:flex">

                                <ModeToggle />
                            </div>
                        </div>

                        {/* Mobile Menu */}
                        <div className="block md:hidden">
                            <button className="rounded-sm bg-gray-100 dark:bg-gray-800 p-2 text-gray-600 dark:text-gray-300 transition hover:text-gray-900 dark:hover:text-white">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="size-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </header>
    );
}

export default Header;
