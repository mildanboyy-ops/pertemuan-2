import Button from "./Component/Button/Button";
import Button1 from "./Component/Button1/Button1";
import Customer from "./Component/Customer/Customer";

function App() {
  // Ini BUat kode javascript biasa
  const a = 10;
  const b = 20;
  console.log(a + b);
  
  // Ini buat JSX (HTML);
  return (
    <>
    
     <Customer nama={"Ucup"} alamat={"Depok"} membership={"Premium"}/>
     <Button nama={"joko"} alamat={"Jakarta"} membership={"Gold"}/>
     <Button nama={"Agus"} alamat={"Bandung"} membership={"Platinum"}/>
     <Button1 />
    </>
  );
};

export default App;
