import { PhotoGallery, SiteFooter, SiteHeader, MapSection, Reservation } from './SharedComponents'

const namelisPhotoNumbers = [
  '6791', '6756', '6758', '6761', '6786',
  '6793', '6796', '6799', '6806', '6939',
  '6941', '6942', '6944', '6947', '6950',
  '6962', '6967',
]

const namelisGalleryImages = namelisPhotoNumbers.map((photoNumber) => ({
  file: `namelis-winter/namelis-winter-${photoNumber}.jpg`,
  smallFile: `namelis-winter/small/namelis-winter-${photoNumber}.jpg`,
  thumbnailFile: `namelis-winter/thumbs/namelis-winter-${photoNumber}.jpg`,
}))

export default function NamelisPage() {
  return (
    <div className="namelis-page">
      <div id="top" className="background">
        <div className="welcome-texts-namelis">
          <img className="sakalu-slenis-logo" src="/icons/logotipai/logo-02-motto-namelis.png" alt="Sakalų slėnis" />
        </div>


        <SiteHeader isNamelisPage />
        <main className="namelis-content" aria-label="Namelis">
          <section className="wrapper">
            <PhotoGallery
              images={namelisGalleryImages}
              title="Galerija"
              headingId="galerija"
              imageAlt="Sodybos namelio žiemos nuotrauka"
            />
            <Reservation />
          </section>
        </main>

        <h2 className="destination">Kur mus rasti</h2>
        <MapSection />
        <p className="closing-text">Sodyba „Sakalų slėnis” laukia svečių bet kuriuo metų laiku!</p>
      </div>
      <SiteFooter />
    </div>
  )
}
