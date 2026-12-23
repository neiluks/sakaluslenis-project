import { useEffect, useRef, useState } from 'react'
import './styles/background.css'
import './styles/general.css'
import './styles/header.css'
import './styles/carousel.css'
import './styles/gallery.css'
import './styles/footer.css'
import './styles/map.css'
import './styles/responsive.css'
import './styles/namelis.css'

// const carouselImages = ['sodyba.jpeg', 'sodyba2.jpeg', 'sodyba3.jpeg', 'sodyba4.jpeg']
const carouselImages = [
  'sodyba-winter',
  'sodyba-winter-2',
  'sodyba-winter-3',
  'sodyba-winter-4',
  'sodyba-winter-5',
].map((image) => ({
  file: `images/carousel/${image}-1920.jpg`,
  smallFile: `images/carousel/${image}-960.jpg`,
}))

/*
const archivedGalleryImages = [
  'pirmas-aukstas-1.jpeg',
  'pirmas-aukstas-6.jpeg',
  'pirmas-aukstas-2.jpeg',
  'pirmas-aukstas-3.jpeg',
  'pirmas-aukstas-7.jpeg',
  'pirmas-aukstas-9.jpeg',
  'pirmas-aukstas-10.jpeg',
  'pirmas-aukstas-11.jpeg',
  ...Array.from({ length: 12 }, (_, index) => `antras-aukstas-${index + 1}.jpeg`),
  ...[1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(
    (number) => `laukas-${number}.jpeg`,
  ),
  ...Array.from({ length: 5 }, (_, index) => `pirtis-${index + 1}.jpeg`),
].map((file) => ({ file }))
*/

const winterPhotoNumbers = [
  '6694', '6701', '6705', '6708', '6715', '6724', '6735', '6739',
  '6740', '6745', '6748', '6766', '6772', '6776', '6780', '6783',
  '6809', '6814', '6819', '6821', '6823', '6826', '6827', '6832', 
  '6833', '6837', '6838', '6844', '6847', '6848', '6852', '6855',
  '6861', '6870', '6878', '6881', '6893', '6894', '6898', '6908',
  '6913', '6917', '6920', '6927', '6929', '6935',
]

const galleryImages = winterPhotoNumbers.map((photoNumber) => ({
  file: `winter/winter-${photoNumber}.jpg`,
  smallFile: `winter/small/winter-${photoNumber}.jpg`,
  thumbnailFile: `winter/thumbs/winter-${photoNumber}.jpg`,
}))

const namelisPhotoNumbers = [
  '6756', '6758', '6761', '6786', '6791',
  '6793', '6796', '6799', '6806',
  '6939', '6941', '6942', '6944',
  '6947', '6950', '6962', '6967',
]

const namelisGalleryImages = namelisPhotoNumbers.map((photoNumber) => ({
  file: `namelis-winter/namelis-winter-${photoNumber}.jpg`,
  smallFile: `namelis-winter/small/namelis-winter-${photoNumber}.jpg`,
  thumbnailFile: `namelis-winter/thumbs/namelis-winter-${photoNumber}.jpg`,
}))

function PhotoGallery({ images, title, headingId, imageAlt }) {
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
    const scrollBehavior = prefersReducedMotion ? 'instant' : 'smooth'

    if (thumbnailBounds.left < containerBounds.left) {
      container.scrollBy({
        left: thumbnailBounds.left - containerBounds.left - 8,
        behavior: scrollBehavior,
      })
    } else if (thumbnailBounds.right > containerBounds.right) {
      container.scrollBy({
        left: thumbnailBounds.right - containerBounds.right + 8,
        behavior: scrollBehavior,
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
          <button
            className="gallery-slide-button gallery-slide-button--previous"
            type="button"
            onClick={() => moveImage(-1)}
            aria-label="Ankstesnė galerijos nuotrauka"
            disabled={images.length < 2}
          >
            &larr;
          </button>
          <button
            className="gallery-slide-button gallery-slide-button--next"
            type="button"
            onClick={() => moveImage(1)}
            aria-label="Kita galerijos nuotrauka"
            disabled={images.length < 2}
          >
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
              <img
                src={`/images/${image.thumbnailFile}`}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

function SiteHeader({ isNamelisPage = false }) {
  const sectionLink = (section) => {
    if (!isNamelisPage) return `#${section}`
    return section === 'galerija' ? '#galerija' : `/#${section}`
  }

  return (
    <header className="header">
      <div className="sections">
        <div className="left-section">
          <a href={isNamelisPage ? '/' : '#top'} aria-label="Sakalų slėnis – pradžia">
            <img className="falcon-icon" src="/icons/logotipai/falcon-logo.png" alt="Sakalų slėnis" />
          </a>
        </div>
        <nav className="right-section" aria-label="Pagrindinė navigacija">
          <div className="section"><a href={sectionLink('pradzia')}>Pradžia</a></div>
          <div className="section"><a href={sectionLink('galerija')}>Galerija</a></div>
          <div className="section"><a href={sectionLink('kontaktai')}>Kontaktai</a></div>
          <div className="section">
            <a href={isNamelisPage ? '/' : '/namelis/'}>
              {isNamelisPage ? 'Sodyba' : 'Namelis'}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function SiteFooter() {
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

function NamelisPage() {
  return (
    <div className="namelis-page">
      <SiteHeader isNamelisPage />
      <div className="background namelis-background">
        <main className="namelis-content" aria-label="Namelis">
          <section className="wrapper">
            <PhotoGallery
              images={namelisGalleryImages}
              title="Galerija"
              headingId="galerija"
              imageAlt="Sodybos namelio žiemos nuotrauka"
            />
          </section>
        </main>
      </div>
      <SiteFooter />
    </div>
  )
}

function App() {
  return window.location.pathname.replace(/\/$/, '') === '/namelis'
    ? <NamelisPage />
    : <HomePage />
}

function HomePage() {
  const [slide, setSlide] = useState(0)
  const [prefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [isCarouselInteractionPaused, setIsCarouselInteractionPaused] = useState(false)

  useEffect(() => {
    if (
      prefersReducedMotion ||
      isCarouselInteractionPaused ||
      carouselImages.length < 2
    ) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setSlide((currentSlide) => (currentSlide + 1) % carouselImages.length)
    }, 5000)

    return () => window.clearTimeout(timeoutId)
  }, [isCarouselInteractionPaused, prefersReducedMotion, slide])

  return (
    <>
      <SiteHeader />

      <div id="top" className="background">
        <div className="welcome-texts">
          <img className="sakalu-slenis-logo" src="/icons/logotipai/logo-02-motto.png" alt="Sakalų slėnis" />
        </div>

        <main className="content">
          <section
            className="carousel"
            aria-label="Sodybos nuotraukos"
            onMouseEnter={() => setIsCarouselInteractionPaused(true)}
            onMouseLeave={() => setIsCarouselInteractionPaused(false)}
            onFocusCapture={() => setIsCarouselInteractionPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsCarouselInteractionPaused(false)
              }
            }}
          >
            <div className="carousel__track-container">
              <ul className="carousel__track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                {carouselImages.map((image, index) => (
                  <li className="carousel__slide" key={image.file}>
                    <img
                      className="carousel__image"
                      src={`/${image.file}`}
                      srcSet={`/${image.smallFile} 960w, /${image.file} 1920w`}
                      sizes="(max-width: 768px) 94vw, 90vw"
                      alt={`Sodybos vaizdas ${index + 1}`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div className="carousel__nav" aria-label="Pasirinkti nuotrauką">
              {carouselImages.map((image, index) => (
                <button
                  className={`carousel__indicator${slide === index ? ' current-slide' : ''}`}
                  key={image.file}
                  type="button"
                  onClick={() => setSlide(index)}
                  aria-label={`Rodyti nuotrauką ${index + 1}`}
                  aria-current={slide === index ? 'true' : undefined}
                />
              ))}
            </div>
          </section>

          <section id="pradzia" className="introductions">
            <div className="introduction">
              <p>
                Sodyba „Sakalų slėnis“ įsikūrusi pušyne, prie didelio tvenkinio, 10 km nuo Telšių miesto. Gražiame vienkiemyje sodyba skirta Jūsų šventei - vestuvėms, krikštynoms, gimtadieniams, rengti klasiokų, grupiokų, bendradarbių susitikimus ar tiesiog maloniai ir turiningai praleisti laiką su draugais ar šeima.
              </p>
            </div>
            <div className="second-introduction">
              <p>
                Jauki pokylių salė talpina 30 žmonių, didelėje terasoje malonu leisti vakarą, besimėgaujant besileidžiančia saule bei šalia tyvuliuojančiu didžiuliu tvenkiniu. Teritorija gražiai sutvarkyta, yra vaikų žaidimų aikštelė, sporto aikštelė, kurioje galima žaisti krepšinį, tinklinį, futbolą, naujai įrengti teniso kortai, o po intensyvių pramogų, sodybos svečiai kviečiami atsipalaiduoti rusiškoje arba japoniškoje pirtyje. Norintiems tiesiog praleisti dieną gryname ore, pasiūlysime terasą ant tvenkinio ar lauko pavėsinę su židiniu, tvenkinyje galima paplaukioti vandens dviračiu ar pasiirstyti valtele.
              </p>
            </div>

            <div className="services-container">
              <div className="services">
                <div className="services-text">Paslaugos</div>
                <div className="leisure-container">
                  <div className="leisure-text">Laisvalaikiui</div>
                  <div>Rusiška pirtis</div>
                  <div>Japoniškas kubilas</div>
                  <div>Terasos</div>
                  <div>Vasarnamis su židiniu</div>
                  <div>Vandens dviratis</div>
                  <div>Teniso kortas</div>
                  <div>Futbolo aikštė</div>
                  <div>Vaikų žaidimų aikštelė</div>
                </div>
                <div className="parties-container">
                  <div className="parties-text">Šventėms</div>
                  <div>30 vietų pokylių salė</div>
                  <div>Virtuvė, indai</div>
                  <div>24 miegamųjų vietų</div>
                  <div>Atskira patalpa nedideliems pobūviams</div>
                </div>
              </div>
            </div>
          </section>

          <section className="wrapper">
            <PhotoGallery
              images={galleryImages}
              title="Galerija"
              headingId="galerija"
              imageAlt="Sodybos žiemą nuotrauka"
            />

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
          </section>

          <h2 className="destination">Kur mus rasti</h2>
          <div className="map-container">
            <iframe
              id="map"
              title="Sakalų slėnio vieta žemėlapyje"
              src="https://www.openstreetmap.org/export/embed.html?bbox=22.325365%2C55.92609%2C22.365365%2C55.94609&layer=mapnik&marker=55.93609%2C22.345365"
              loading="lazy"
            />
          </div>
          <p className="closing-text">Sodyba „Sakalų slėnis” laukia svečių bet kuriuo metų laiku!</p>
        </main>
      </div>

      <SiteFooter />
    </>
  )
}

export default App
