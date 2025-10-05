import RegistrationForm from "./components/RegistrationForm";
import "./index.css";

function App() {
  return (
    <div
      className="min-h-screen bg-cover p-5 bg-[url('/images/banner.jpg')] md:bg-[url('/images/banner-desktop.png')] md:bg-center"
      style={{ backgroundPosition: "center -80px" }}
    >
      <div className="flex justify-center pt-10 pb-8">
        <img src="/images/GMSA.png" alt="GMSA Logo" className="w-20 h-20" />
      </div>

      <RegistrationForm />
    </div>
  );
}

export default App;
