import { Route, Routes } from "react-router-dom";
import "./index.css"
import Auth from "./pages/Auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient()

function App() {
  return (

    <QueryClientProvider client={queryClient}>
      <Toaster />
      <div className="container mx-auto xl:max-w-7xl">
        <Routes>
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </QueryClientProvider>
  )
}

export default App;