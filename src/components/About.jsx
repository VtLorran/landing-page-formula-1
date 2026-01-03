function About() {
  return (
    <section id="about" className="w-screen flex justify-center mt-16">
      <div className="max-w-7xl w-full p-4 border-stone-400">
        <h1 className="text-center text-3xl font-semibold">Sobre o Evento</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 place-items-center mt-8">
          <div className="w-full max-w-3xl bg-white h-auto sm:h-150 rounded-2xl">
            <div className="p-3 rounded-2xl">
              <img
                className="rounded-2xl h-70"
                src="https://racingonline.com.br/wp-content/uploads/2023/10/BetoIssa_F1_GPSP_2022_3672-scaled.jpg"
                alt=""
              />
              <div className="mt-5 p-2">
                <h1 className="text-2xl sm:text-3xl font-semibold">O que é?</h1>
                <p className="text-sm sm:text-lg mt-4 text-justify">
                  Um evento dedicado aos fãs de Fórmula 1, criado para celebrar a
                  velocidade, a emoção e a história do maior campeonato de
                  automobilismo do mundo. Uma experiência pensada para aproximar o
                  público do universo da F1.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full max-w-3xl bg-white h-auto sm:h-150 rounded-2xl">
            <div className="p-3 rounded-2xl">
              <img
                className=" h-70 rounded-2xl"
                src="https://admin.cnnbrasil.com.br/wp-content/uploads/sites/12/2024/11/evento-f1-e1731459400531.jpg?w=1020"
                alt=""
              />
              <div className="mt-5 p-2">
                <h1 className="text-2xl sm:text-3xl font-semibold">O que vai ter?</h1>
                <p className="text-sm sm:text-lg mt-4 text-justify">
                  O evento contará com transmissões de corridas, atrações
                  interativas, exposições temáticas, simuladores e conteúdos
                  exclusivos. Tudo planejado para oferecer uma experiência
                  completa aos fãs da Fórmula 1.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full max-w-3xl bg-white h-auto sm:h-150 rounded-2xl">
            <div className=" p-3 rounded-2xl">
              <img
                className=" h-70 rounded-2xl"
                src="https://images.pexels.com/photos/547766/pexels-photo-547766.jpeg"
                alt=""
              />
              <div className="mt-5 p-2">
                <h1 style={{ fontFamily: 'Poppins, sans-serif' }} className="text-2xl sm:text-3xl font-semibold">Local e Horário</h1>
                <p className="text-sm sm:text-lg mt-4 text-justify">
                  O evento será realizado no Autódromo de Interlagos, em São
                  Paulo, um dos circuitos mais tradicionais da Fórmula 1. A
                  programação acontece no dia 12 de outubro, com início às 14h.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
