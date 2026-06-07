import { RouterProvider } from "react-router";
import { QueryProvider } from "./providers/QueryProvider";
import { router } from "./routes";
import { Toaster } from "@/components/ui/sonner";
import { ConfirmProvider } from "@/contexts/confirm-context";

export default function App() {
  return (
    <QueryProvider>
      <ConfirmProvider>
        <RouterProvider router={router} />
        <Toaster />
      </ConfirmProvider>
    </QueryProvider>
  );
}
