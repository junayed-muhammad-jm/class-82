import FrontLayout from "@/components/layout/FrontLayout";
import DashboardLayout from "@/module/DashboardLayout";
import Login from "@/page/auth/Login";

import ResetPassword from "@/page/auth/ResetPassword";
import SentOtp from "@/page/auth/SentOtp";
import SignUp from "@/page/auth/Signup";
import VerifyOtp from "@/page/auth/verifyOtp";
import BlogPage from "@/page/blog/BlogPage";
import AllCategories from "@/page/category/AllCategories";
import CreateCategory from "@/page/category/crateCategory";
import EditCategory from "@/page/category/EditCategory";

import ContactPage from "@/page/contact/Contact";
import HomePage from "@/page/home";
import SingleBlog from "@/page/Single-blog";
import { WithAuth } from "@/utils/withAuth";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: FrontLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "/single-blog/:slug",
        Component: SingleBlog,
      },
      {
        path: "/contact",
        Component: ContactPage,
      },
      {
        path: "/blog-page",
        Component: BlogPage,
      },
      {
        path: "/login",
        Component: Login,
      },

      {
        path: "/sign-up",
        Component: SignUp,
      },

      {
        path: "/sent-otp",
        Component: SentOtp,
      },
      {
        path: "/verify-otp",
        Component: VerifyOtp,
      },
      {
        path: "/reset-password",
        Component: ResetPassword,
      },
    ],
  },
  {
    path: "me",
    Component: WithAuth(DashboardLayout),
    children: [
      {
        path: "create-category",
        Component: CreateCategory,
      },
      {
        path: "all-categories",
        Component: AllCategories,
      },
      {
        path: "edit-category/:id",
        Component: EditCategory,
      },
    ],
  },
]);

export default router;
