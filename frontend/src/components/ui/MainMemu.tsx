import { Link } from "react-router";

function MainMenu() {

    const menus = [
        {
            id: 1,
            link: "/",
            label: "Home"
        },
        {
            id: 2,
            link: "/about",
            label: "About"
        },
        {
            id: 3,
            link: "/contact",
            label: "Contact"
        },
        {
            id: 4,
            link: "/blog-page",
            label: "Blogs"
        },

    ]
    return<ul className="flex items-center gap-6 text-sm">
  {menus.map((menu) => (
    <li key={menu.id}>
      <Link
        className="transition text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
        to={menu.link}
      >
        {menu.label}
      </Link>
    </li>
  ))}
</ul>;
}

export default MainMenu;