import { useEffect, useMemo, useState } from 'react'
import './styles/background.css'
import './styles/general.css'
import './styles/header.css'
import './styles/carousel.css'
import './styles/gallery.css'
import './styles/footer.css'
import './styles/map.css'
import './styles/responsive.css'

const carouselImages = ['sodyba.jpeg', 'sodyba2.jpeg', 'sodyba3.jpeg', 'sodyba4.jpeg']

const galleryImages = [
  ['pirmas-aukstas-1.jpeg', 'gyvenamos patalpos'],
  ['pirmas-aukstas-6.jpeg', 'banketinė salė'],
  ['pirmas-aukstas-2.jpeg', 'banketinė salė'],
  ['pirmas-aukstas-3.jpeg', 'gyvenamos patalpos'],
  ['pirmas-aukstas-7.jpeg', 'gyvenamos patalpos'],
  ['pirmas-aukstas-9.jpeg', 'banketinė salė'],
  ['pirmas-aukstas-10.jpeg', 'gyvenamos patalpos'],
  ['pirmas-aukstas-11.jpeg', 'gyvenamos patalpos'],
  ...Array.from({ length: 12 }, (_, index) => [
    `antras-aukstas-${index + 1}.jpeg`,
    'gyvenamos patalpos',
  ]),
  ...[1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((number) => [
    `laukas-${number}.jpeg`,
    'laisvalaikis',
  ]),
  ...Array.from({ length: 5 }, (_, index) => [
    `pirtis-${index + 1}.jpeg`,
    'pirtis',
  ]),
].map(([file, category]) => ({ file, category }))

const categories = [
  ['visi', 'Visi'],
  ['gyvenamos patalpos', 'Gyvenamos patalpos'],
  ['banketinė salė', 'Banketinė salė'],
  ['pirtis', 'Pirtis'],
  ['laisvalaikis', 'Laisvalaikis'],
]

const initialGalleryImageCount = 8

function App() {
  const [slide, setSlide] = useState(0)
  const [filter, setFilter] = useState('visi')
  const [showAllImages, setShowAllImages] = useState(false)
  const [featuredImage, setFeaturedImage] = useState(galleryImages[0])
  const [prefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [isGalleryInteractionPaused, setIsGalleryInteractionPaused] = useState(false)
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

  const moveSlide = (nextSlide) => {
    setSlide(Math.min(Math.max(nextSlide, 0), carouselImages.length - 1))
  }

  const filteredGalleryImages = useMemo(
    () => galleryImages.filter((image) => filter === 'visi' || image.category === filter),
    [filter],
  )
  const visibleGalleryImages = useMemo(
    () => (showAllImages
      ? filteredGalleryImages
      : filteredGalleryImages.slice(0, initialGalleryImageCount)),
    [filteredGalleryImages, showAllImages],
  )

  useEffect(() => {
    if (
      prefersReducedMotion ||
      isGalleryInteractionPaused ||
      filteredGalleryImages.length < 2
    ) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      const currentIndex = filteredGalleryImages.findIndex(
        (image) => image.file === featuredImage.file,
      )
      const nextIndex = (currentIndex + 1) % filteredGalleryImages.length
      setFeaturedImage(filteredGalleryImages[nextIndex])
    }, 5000)

    return () => window.clearTimeout(timeoutId)
  }, [
    featuredImage.file,
    filteredGalleryImages,
    isGalleryInteractionPaused,
    prefersReducedMotion,
  ])

  const selectGalleryCategory = (name) => {
    const firstImage = galleryImages.find(
      (image) => name === 'visi' || image.category === name,
    )
    setFilter(name)
    setShowAllImages(false)
    if (firstImage) setFeaturedImage(firstImage)
  }

  const toggleGalleryImages = () => {
    setShowAllImages((isExpanded) => !isExpanded)
  }

  const moveGalleryImage = (direction) => {
    if (filteredGalleryImages.length < 2) return

    const currentIndex = filteredGalleryImages.findIndex(
      (image) => image.file === featuredImage.file,
    )
    const nextIndex = (Math.max(currentIndex, 0) + direction + filteredGalleryImages.length)
      % filteredGalleryImages.length
    setFeaturedImage(filteredGalleryImages[nextIndex])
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
          <span className="title">Kategorija: <span>{selectedImage?.category}</span></span>
          <button className="icon" type="button" onClick={() => setSelectedImage(null)} aria-label="Uždaryti nuotrauką">×</button>
        </div>
        <div className="image-box">
          {selectedImage && <img src={`/images/${selectedImage.file}`} alt={selectedImage.category} />}
        </div>
      </div>
      <button
        className={`shadow${selectedImage ? ' show' : ''}`}
        type="button"
        aria-label="Uždaryti nuotraukos peržiūrą"
        onClick={() => setSelectedImage(null)}
      />

      <header className="header">
        <div className="sections">
          <div className="left-section">
            <a href="#top" aria-label="Sakalų slėnis – pradžia">
              <img className="falcon-icon" src="/icons/logotipai/falcon-logo.png" alt="Sakalų slėnis" />
            </a>
          </div>
          <nav className="right-section" aria-label="Pagrindinė navigacija">
            <div className="section"><a href="#pradzia">Pradžia</a></div>
            <div className="section"><a href="#galerija">Galerija</a></div>
            <div className="section"><a href="#kontaktai">Kontaktai</a></div>
          </nav>
        </div>
      </header>

      <div id="top" className="background">
        <div className="welcome-texts">
          <img className="sakalu-slenis-logo" src="/icons/logotipai/logo-02-motto.png" alt="Sakalų slėnis" />
        </div>

        <main className="content">
          <section className="carousel" aria-label="Sodybos nuotraukos">
            <button
              className={`carousel__button carousel__button--left${slide === 0 ? ' is-hidden' : ''}`}
              type="button"
              onClick={() => moveSlide(slide - 1)}
              aria-label="Ankstesnė nuotrauka"
            >
              &larr;
            </button>
            <div className="carousel__track-container">
              <ul className="carousel__track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                {carouselImages.map((image, index) => (
                  <li className="carousel__slide" key={image}>
                    <img className="carousel__image" src={`/${image}`} alt={`Sodybos vaizdas ${index + 1}`} />
                  </li>
                ))}
              </ul>
            </div>
            <button
              className={`carousel__button carousel__button--right${slide === carouselImages.length - 1 ? ' is-hidden' : ''}`}
              type="button"
              onClick={() => moveSlide(slide + 1)}
              aria-label="Kita nuotrauka"
            >
              &rarr;
            </button>
            <div className="carousel__nav" aria-label="Pasirinkti nuotrauką">
              {carouselImages.map((image, index) => (
                <button
                  className={`carousel__indicator${slide === index ? ' current-slide' : ''}`}
                  key={image}
                  type="button"
                  onClick={() => moveSlide(index)}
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
            <h2 id="galerija" className="gallery">Galerija</h2>
            <nav aria-label="Galerijos kategorijos">
              <div className="items">
                {categories.map(([name, label]) => (
                  <button
                    className={`item${filter === name ? ' active' : ''}`}
                    data-name={name}
                    key={name}
                    onClick={() => selectGalleryCategory(name)}
                    type="button"
                    aria-pressed={filter === name}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </nav>

            <div
              className="gallery-showcase"
              onMouseEnter={() => setIsGalleryInteractionPaused(true)}
              onMouseLeave={() => setIsGalleryInteractionPaused(false)}
              onFocusCapture={() => setIsGalleryInteractionPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsGalleryInteractionPaused(false)
                }
              }}
            >
              <div
                className="gallery-featured-frame"
              >
                <button
                  className="gallery-featured-image"
                  type="button"
                  onClick={() => setSelectedImage(featuredImage)}
                  aria-label="Padidinti pasirinktą nuotrauką"
                >
                  <img
                    key={featuredImage.file}
                    src={`/images/${featuredImage.file}`}
                    alt={featuredImage.category}
                  />
                </button>
                <button
                  className="gallery-slide-button gallery-slide-button--previous"
                  type="button"
                  onClick={() => moveGalleryImage(-1)}
                  aria-label="Ankstesnė galerijos nuotrauka"
                  disabled={filteredGalleryImages.length < 2}
                >
                  &larr;
                </button>
                <button
                  className="gallery-slide-button gallery-slide-button--next"
                  type="button"
                  onClick={() => moveGalleryImage(1)}
                  aria-label="Kita galerijos nuotrauka"
                  disabled={filteredGalleryImages.length < 2}
                >
                  &rarr;
                </button>
              </div>
              <div
                id="gallery-images"
                className="gallery-container"
                role="group"
                aria-label="Galerijos miniatiūros"
              >
                {visibleGalleryImages.map((image, index) => (
                  <button
                    className={`image show${featuredImage.file === image.file ? ' active' : ''}`}
                    data-name={image.category}
                    key={image.file}
                    onClick={() => setFeaturedImage(image)}
                    type="button"
                    aria-label={`Rodyti nuotrauką ${index + 1}: ${image.category}`}
                    aria-pressed={featuredImage.file === image.file}
                  >
                    <img src={`/images/${image.file}`} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
            {filteredGalleryImages.length > initialGalleryImageCount && (
              <div className="gallery-toggle-container">
                <button
                  className="gallery-toggle-button"
                  type="button"
                  aria-controls="gallery-images"
                  aria-expanded={showAllImages}
                  onClick={toggleGalleryImages}
                >
                  {showAllImages ? 'Rodyti mažiau' : 'Rodyti daugiau'}
                </button>
              </div>
            )}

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
        <a className="copyright">© 2027 Sodyba Sakalų slėnis</a>
      </footer>
    </>
  )
}

export default App
