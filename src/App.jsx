const cards = [
  {
    title: 'Voltaje',
    value: '119 V',
    icon: '⚡',
    status: 'Normal'
  },
  {
    title: 'Corriente',
    value: '2.4 A',
    icon: '🔌',
    status: 'Estable'
  },
  {
    title: 'Potencia',
    value: '286 W',
    icon: '💡',
    status: 'Consumo Medio'
  },
  {
    title: 'Movimiento PIR',
    value: 'Detectado',
    icon: '🚶',
    status: 'Activo'
  }
]

const alerts = [
  'Consumo elevado detectado entre 7PM y 9PM',
  'No se detecta movimiento en sala',
  'La iluminación permanece activa desde hace 30 minutos'
]

export default function App() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>

            <h1 className="text-4xl font-bold tracking-tight">
              NeuroHome
            </h1>

            <p className="text-slate-400 mt-2">
              Plataforma Inteligente de Monitoreo Energético
            </p>

          </div>

          <div className="flex gap-3 flex-wrap">

            <button className="bg-cyan-500 hover:bg-cyan-400 transition-all px-5 py-3 rounded-2xl font-semibold">
              Analizar Consumo IA
            </button>

            <button className="bg-slate-800 hover:bg-slate-700 transition-all px-5 py-3 rounded-2xl border border-slate-700">
              Actualizar Datos
            </button>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {cards.map((card, index) => (

            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
            >

              <div className="flex items-center justify-between mb-4">

                <div className="text-4xl">
                  {card.icon}
                </div>

                <div className="text-sm bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full">
                  {card.status}
                </div>

              </div>

              <h2 className="text-slate-400 text-sm mb-2">
                {card.title}
              </h2>

              <div className="text-3xl font-bold">
                {card.value}
              </div>

            </div>

          ))}

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

          <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6">

            <div className="flex items-center justify-between mb-5">

              <div>

                <h2 className="text-2xl font-bold mb-1">
                  Dashboard Energético
                </h2>

                <p className="text-slate-400 text-sm">
                  Integración de Grafana en tiempo real
                </p>

              </div>

              <div className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm">
                Online
              </div>

            </div>

            <div className="w-full h-[520px] rounded-2xl overflow-hidden border border-slate-800 bg-black">

            <iframe
  src="http://136.116.242.159:3000/public-dashboards/f05856aadf344068b931ddc8b7441d07"
  width="100%"
  height="500"
  style={{
    border: "none",
    borderRadius: "20px",
    overflow: "hidden"
  }}
  title="Grafana Dashboard"
></iframe>

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col gap-5">

            <div>

              <h2 className="text-2xl font-bold mb-2">
                Inteligencia Artificial
              </h2>

              <p className="text-slate-400 text-sm">
                Recomendaciones automáticas generadas por IA
              </p>

            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">

              <div className="text-cyan-400 text-sm mb-2">
                IA ANALYSIS
              </div>

              <p className="leading-relaxed text-slate-200">
                Se detectó un aumento del consumo energético entre las 7PM y 9PM.
              </p>

            </div>

            <div className="bg-slate-950 rounded-2xl border border-slate-800 p-5">

              <div className="text-amber-400 text-sm mb-2">
                ESTADO DEL HOGAR
              </div>

              <div className="space-y-3">

                <div className="flex justify-between">
                  <span className="text-slate-400">Iluminación</span>
                  <span className="text-emerald-400">Activa</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Movimiento</span>
                  <span className="text-cyan-400">Detectado</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">Consumo</span>
                  <span className="text-yellow-400">Moderado</span>
                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-5">
            Alertas Inteligentes
          </h2>

          <div className="space-y-4">

            {alerts.map((alert, index) => (

              <div
                key={index}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-start gap-4"
              >

                <div className="text-2xl">
                  ⚠️
                </div>

                <div className="text-slate-300">
                  {alert}
                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  )

}