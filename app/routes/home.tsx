import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { Apps } from "~/usReducer/useReducer";
import { App } from "~/state_managements/zustands";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <Welcome />
      <App />
    </>
  );
}
