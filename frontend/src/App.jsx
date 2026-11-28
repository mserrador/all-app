import { BrowserRouter } from "react-router-dom"

// components
import Navbar from "./components/Navbar";

// AppRouter
import AppRouter from "./router/AppRouter";

function App() {

  return (
    <>
      <h1>ALL-APP</h1>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </>
  );
}

export default App;