import { useEffect, useRef, useState } from 'react'

export function PhotoGallery({ images, title, headingId, imageAlt }) {
  const [featuredImage, setFeaturedImage] = useState(images[0])
  const galleryThumbnailsRef = useRef(null)
  const [prefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [isInteractionPaused, setIsInteractionPaused] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    if (!selectedImage) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedImage(null)
    }

    document.body.style.overflowY = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflowY = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedImage])

  useEffect(() => {
    if (prefersReducedMotion || isInteractionPaused || images.length < 2) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      const currentIndex = images.findIndex(
        (image) => image.file === featuredImage.file,
      )
      setFeaturedImage(images[(currentIndex + 1) % images.length])
    }, 5000)

    return () => window.clearTimeout(timeoutId)
  }, [featuredImage.file, images, isInteractionPaused, prefersReducedMotion])

  useEffect(() => {
    const container = galleryThumbnailsRef.current
    const activeThumbnail = container?.querySelector('.image.active')
    if (!container || !activeThumbnail) return

    const containerBounds = container.getBoundingClientRect()
    const thumbnailBounds = activeThumbnail.getBoundingClientRect()

    if (thumbnailBounds.left < containerBounds.left) {
      container.scrollBy({
        left: thumbnailBounds.left - containerBounds.left - 8,
      })
    } else if (thumbnailBounds.right > containerBounds.right) {
      container.scrollBy({
        left: thumbnailBounds.right - containerBounds.right + 8,
      })
    }
  }, [featuredImage.file, prefersReducedMotion])

  const moveImage = (direction) => {
    if (images.length < 2) return

    const currentIndex = images.findIndex(
      (image) => image.file === featuredImage.file,
    )
    const nextIndex = (Math.max(currentIndex, 0) + direction + images.length)
      % images.length
    setFeaturedImage(images[nextIndex])
  }

  return (
    <>
      <div
        className={`preview-box${selectedImage ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!selectedImage}
        aria-label="Nuotraukos peržiūra"
      >
        <div className="details">
          <button className="icon" type="button" onClick={() => setSelectedImage(null)} aria-label="Uždaryti nuotrauką">×</button>
        </div>
        <div className="image-box">
          {selectedImage && (
            <img
              src={`/images/${selectedImage.file}`}
              srcSet={`/images/${selectedImage.smallFile} 800w, /images/${selectedImage.file} 1600w`}
              sizes="90vw"
              alt={imageAlt}
              decoding="async"
            />
          )}
        </div>
      </div>
      <button
        className={`shadow${selectedImage ? ' show' : ''}`}
        type="button"
        aria-label="Uždaryti nuotraukos peržiūrą"
        onClick={() => setSelectedImage(null)}
      />

      <h2 id={headingId} className="gallery">{title}</h2>
      <div
        className="gallery-showcase"
        onMouseEnter={() => setIsInteractionPaused(true)}
        onMouseLeave={() => setIsInteractionPaused(false)}
        onFocusCapture={() => setIsInteractionPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsInteractionPaused(false)
          }
        }}
      >
        <div className="gallery-featured-frame">
          <button
            className="gallery-featured-image"
            type="button"
            onClick={() => setSelectedImage(featuredImage)}
            aria-label="Padidinti pasirinktą nuotrauką"
          >
            <img
              key={featuredImage.file}
              src={`/images/${featuredImage.file}`}
              srcSet={`/images/${featuredImage.smallFile} 800w, /images/${featuredImage.file} 1600w`}
              sizes="(max-width: 800px) 100vw, 1570px"
              alt={imageAlt}
              decoding="async"
              fetchPriority="high"
            />
          </button>
          <button className="gallery-slide-button gallery-slide-button--previous" type="button" onClick={() => moveImage(-1)} aria-label="Ankstesnė galerijos nuotrauka" disabled={images.length < 2}>
            &larr;
          </button>
          <button className="gallery-slide-button gallery-slide-button--next" type="button" onClick={() => moveImage(1)} aria-label="Kita galerijos nuotrauka" disabled={images.length < 2}>
            &rarr;
          </button>
        </div>
        <div
          id={`${headingId}-images`}
          className="gallery-container"
          ref={galleryThumbnailsRef}
          role="group"
          aria-label="Galerijos miniatiūros"
        >
          {images.map((image, index) => (
            <button
              className={`image show${featuredImage.file === image.file ? ' active' : ''}`}
              key={image.file}
              onClick={() => setFeaturedImage(image)}
              type="button"
              aria-label={`Rodyti nuotrauką ${index + 1}`}
              aria-pressed={featuredImage.file === image.file}
            >
              <img src={`/images/${image.thumbnailFile}`} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export function SiteHeader({ isNamelisPage = false }) {
  const sectionLink = (section) => {
    if (section === 'pradzia') return '#top'
    if (section === 'kontaktai') return '#kontaktai'
    if (!isNamelisPage) return `#${section}`
    return section === 'galerija' ? '#galerija' : `/#${section}`
  }

  const scrollToTop = (event) => {
    event.preventDefault()
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
  }

  const scrollToBottom = (event) => {
    event.preventDefault()
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      left: 0,
      behavior: 'smooth',
    })
  }

  return (
    <header className="header">
      <div className="sections">
        <div className="left-section">
          <a href="/" aria-label="Sakalų slėnis – pradžia">
            <img className="falcon-icon" src="/icons/logotipai/falcon-logo.png" alt="Sakalų slėnis" />
          </a>
        </div>
        <nav className="right-section" aria-label="Pagrindinė navigacija">
          <div className="section"><a href={sectionLink('pradzia')} onClick={scrollToTop}>Pradžia</a></div>
          <div className="section"><a href={sectionLink('galerija')}>Galerija</a></div>
          <div className="section"><a href={sectionLink('kontaktai')} onClick={scrollToBottom}>Kontaktai</a></div>
          <div className="section">
            <button className="namelis-button" onClick={() => window.location.href = isNamelisPage ? '/' : '/namelis/'}>
              {isNamelisPage ? 'Sodyba' : 'Namelis'}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export function Reservation() {
  return (
    <section className="reserve-container" aria-label="Rezervacija">
      <h2 id="reserve" className="reserve">Rezervuok jau dabar</h2>
      <a className="phone-number" href="tel:+37068664809">+37068664809</a>
      <div className="or-text">arba</div>
      <div className="logos-container">
        <a target="_blank" rel="noreferrer" href="https://www.prieezero.lt/lt/apgyvendinimas/sodyba-sakalu-slenis-4415/">
          <img className="prie-ezero-logo" src="/icons/Prie-ezero-logo.png" alt="Rezervuoti per Prie ežero" />
        </a>
        <a target="_blank" rel="noreferrer" href="https://www.booking.com/hotel/lt/sodyba-quot-sakalu-slenis-quot.lt.html">
          <img className="booking-logo" src="/icons/Booking-logo.png" alt="Rezervuoti per Booking.com" />
        </a>
      </div>
    </section>
  )
}

export function MapSection() {
  return (
    <div className="map-container">
      <iframe
        id="map"
        title="Sakalų slėnio vieta žemėlapyje"
        src="https://www.openstreetmap.org/export/embed.html?bbox=22.325365%2C55.92609%2C22.365365%2C55.94609&layer=mapnik&marker=55.93609%2C22.345365"
        loading="lazy"
      />
    </div>
  )
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="kontaktai" className="footer-container">
      <div className="footer">
        <div className="footer-heading footer-1">
          <h2>Kontaktai:</h2>
          <a href="tel:+37068664809">+37068664809</a>
          <a href="mailto:neringa73@gmail.com">neringa73@gmail.com</a>
        </div>
        <div className="footer-heading footer-2">
          <h2>Adresas:</h2>
          <a href="https://maps.google.com/?q=55.93609,22.345365">Sakalų I km., Viešvėnų sen., Telšių rajonas</a>
        </div>
      </div>
      <a className="copyright">© {currentYear} Sodyba Sakalų slėnis</a>
    </footer>
  )
}
