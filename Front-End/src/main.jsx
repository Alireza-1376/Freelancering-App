import ReactDom from "react-dom/client"
import App from "./App"
import { BrowserRouter } from "react-router-dom"
import DarkModeProvider from "./context/DarkModeContext";
const root = document.getElementById("root")

ReactDom.createRoot(root).render(
  <DarkModeProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </DarkModeProvider>
)