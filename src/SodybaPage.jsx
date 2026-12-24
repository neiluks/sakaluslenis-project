import { useEffect, useState } from 'react'
import { PhotoGallery, SiteFooter, SiteHeader } from './SharedComponents'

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

export default function SodybaPage() {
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
