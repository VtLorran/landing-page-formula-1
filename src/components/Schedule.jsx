import { scheduleData } from "../data/scheduleData";

function Schedule() {
  return (
    <section id="schedule" className="w-screen flex justify-center mt-16">
      <div className="max-w-7xl w-full p-4 border-stone-400">
        <h1 className="text-center text-3xl font-semibold">
          Programação do Evento
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 place-items-center mt-8">
          {scheduleData.map((event) => (
            <div
              key={event.id}
              className="w-full max-w-3xl bg-white rounded-2xl h-auto sm:h-180" 
            >
              <div className="p-3">
                <img
                  className="h-100 rounded-2xl w-full object-cover"
                  src={event.img}
                  alt={event.events}
                />
              </div>

              <div className="p-3">
                <h1 className="text-2xl sm:text-3xl font-semibold">
                  {event.events}
                </h1>

                <p className="  text-sm sm:text-lg mt-4 text-justify">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default Schedule;
