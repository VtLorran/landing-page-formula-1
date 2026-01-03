import Form from "../components/forms/Form";
import Input from "../components/forms/Input";
import Select from "../components/forms/Select";

function Tickets() {
  return (
    <section id="tickets" className="w-screen flex justify-center mt-16">
      <div className="max-w-7xl w-full p-4">
        
        <Form>
            <h1 className="text-center text-3xl font-semibold">Ingressos</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Nome Completo" placeholder="Digite seu nome completo" />
                <Input label="Email" placeholder="Digite seu Email" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label="CPF"/>
                <Input label="Telefone" />
                <Input label="Data de Nascimento" type = "date" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                label = "Tipo do ingresso"
                options = {["Pista", "Premiun", "VIP"]}
                />
                <Select
                label = "Pagamento"
                options = {["Pix", "Cartão", "Boleto"]}
                />
            </div>

            <div className="flex justify-center mt-5">
                <button className="bg-red-500 w-50 rounded-2xl shadow-sm cursor-pointer hover:bg-red-700 text-white p-4">
                    Enviar
                </button>
            </div>
        </Form>
      </div>
    </section>
  );
}

export default Tickets;
