import { useState, useEffect } from "react";
import { galleryItems } from "../data/galleryData";

export default function GaleriaPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    if (selectedImage) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Sabores e Atmosfera</span>
          <h1>Galeria Visual</h1>
          <p>
            Nove registros inspirados nos pratos, drinks e no clima acolhedor da
            praça. Clique em qualquer foto para ampliar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <figure className="gallery-figure" key={item.id}>
                <button
                  className="gallery-trigger"
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  aria-label={`Ampliar imagem: ${item.title}`}
                >
                  <img
                    className="gallery-img"
                    src={item.src}
                    alt={item.alt}
                  />
                </button>
                <figcaption className="gallery-caption">
                  <strong>{item.title}</strong>
                  Crédito:{" "}
                  <a
                    href={item.creditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.creditName}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da imagem"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedImage(null);
            }
          }}
        >
          <div className="lightbox-content">
            <button
              className="lightbox-close"
              type="button"
              onClick={() => setSelectedImage(null)}
            >
              Fechar
            </button>
            <img
              className="lightbox-img"
              src={selectedImage.src}
              alt={selectedImage.alt}
            />
            <p className="lightbox-caption">{selectedImage.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
