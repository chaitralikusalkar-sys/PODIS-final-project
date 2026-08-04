import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/Footer";

function App(){

return (

<div className="app">

<Navbar/>

<main className="main-content">
<AppRoutes/>
</main>

<Footer/>

</div>

);

}

export default App;