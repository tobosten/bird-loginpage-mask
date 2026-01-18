import "./index.css";
import LoginField from "./components/LoginField";
import LoginImage from "./components/LoginImage";
import Footer from "./components/Footer";

/* 
  #636363	(99,99,99)
  #3b3b3b	(59,59,59)
  #222222	(34,34,34)
  */

function App() {
  return (
    <div className="app">
      <main className="main-content">
        <LoginImage />
        <LoginField />
      </main>
      <Footer />
    </div>
  );
}

export default App;
