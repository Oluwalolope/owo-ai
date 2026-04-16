import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout";
import { ChatHome } from "./pages/chat-home";
import { Gigs } from "./pages/gigs";
import { Expenses } from "./pages/expenses";
import { Opportunities } from "./pages/opportunities";
import { Profile } from "./pages/profile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: ChatHome },
      { path: "gigs", Component: Gigs },
      { path: "expenses", Component: Expenses },
      { path: "opportunities", Component: Opportunities },
      { path: "profile", Component: Profile },
    ],
  },
]);
