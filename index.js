
const products = [
  {
    handle: 'cama-calming-donut',
    title: 'Cama Calmante Donut para Perros y Gatos',
    price: '49.90',
    desc: 'Cama circular con borde elevado y espuma de memoria. Material suave tipo peluche, ideal para reducir ansiedad y mejorar el sueño.',
    img: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=60',
    supplier: 'Spocket',
    supplier_url: 'https://www.spocket.co/dropship/pets-beds-blankets/calming-pet-bed-dep-size-m-washable?srsltid=AfmBOop-sP8TAZuC4gYGehQVaj6B-qFzLtsz9i2jGxi2jzpJLiE9C2n3'
  },
  {
    handle: 'chaleco-antiestrés',
    title: 'Chaleco Antiestrés (ThunderShirt style)',
    price: '34.90',
    desc: 'Chaleco que aplica presión suave para reducir el estrés en perros; recomendado para viajes, tormentas y visitas al veterinario.',
    img: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=60',
    supplier: 'ThunderShirt (official)',
    supplier_url: 'https://thundershirt.com/products/thundershirt-for-dogs'
  },
  {
    handle: 'difusor-feromonas',
    title: 'Difusor de Feromonas para Perros (Kit + Recambio)',
    price: '34.50',
    desc: 'Difusor plug-in con feromonas que imitan el apego materno; reduce comportamiento por estrés como marcaje, ladridos o miedos.',
    img: 'https://images.unsplash.com/photo-1516685018646-549d3b8b5d3b?auto=format&fit=crop&w=1200&q=60',
    supplier: 'SENTRY / Generic',
    supplier_url: 'https://sentrypetcare.com/product/sentry-behavior-and-calming-diffuser-for-dogs-1-5-ounce/'
  }
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 p-8">
      <header className="max-w-6xl mx-auto flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center font-bold">PC</div>
          <div>
            <h1 className="text-xl font-semibold">PetCalma</h1>
            <p className="text-xs text-gray-500">Bienestar para mascotas — envío internacional</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#productos" className="hover:underline">Productos</a>
          <a href="#proveedores" className="hover:underline">Proveedores</a>
        </nav>
      </header>

      <section id="productos" className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => (
          <article key={p.handle} className="bg-white rounded-xl shadow p-4">
            <img src={p.img} alt={p.title} className="h-48 w-full object-cover rounded-md" />
            <h3 className="mt-3 font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-500 mt-2">{p.desc}</p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">€{p.price}</div>
                <div className="text-xs text-gray-400">Envío 7-21 días</div>
              </div>
              <div className="flex flex-col gap-2">
                <a className="px-4 py-2 bg-amber-500 text-white rounded-md text-center" href={p.supplier_url} target="_blank" rel="noreferrer">Ver proveedor</a>
                <button className="px-4 py-2 border rounded-md text-sm">Añadir</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
