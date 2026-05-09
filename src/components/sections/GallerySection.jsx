function GallerySection({ items }) {
  return (
    <section id="gallery" className="mx-auto w-full max-w-6xl px-6 py-14">
      <div className="mb-8 text-center">
        <h3 className="text-3xl font-bold text-slate-900">Our Gallery</h3>
        <p className="mt-3 text-slate-600">
          Replace these sample images with your real property photos.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <img src={item.imageUrl} alt={item.title} className="h-52 w-full object-cover" />
            <div className="px-4 py-3">
              <p className="text-sm font-semibold text-slate-800">{item.title}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default GallerySection
