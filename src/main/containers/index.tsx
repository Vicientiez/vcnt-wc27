import { createRoot } from "react-dom/client";
import store from "../../config/redux/store";
import { Provider } from "react-redux";
import UnSigned from "../providers/context/UnSigned.tsx";

createRoot(document.getElementById("root")!).render(<Provider store={ store }><UnSigned/></Provider>)