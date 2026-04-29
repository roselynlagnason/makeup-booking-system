// import Hero from "../../components/Hero"
// import ServiceCard from "../../components/ServiceCard"

// import naturalGlam from "../../assets/services/IMG_0058.JPG"
// import fullGlam from "../../assets/services/IMG_0477.jpg"
// import bridal from "../../assets/services/IMG_0483.jpg"
// import debut from "../../assets/services/IMG_0975.jpg"
// import editorial from "../../assets/services/IMG_0994.jpg"
// import homeService from "../../assets/services/IMG_1005.jpg"

// const serviceImages = {
//   "Natural Glam": naturalGlam,
//   "Full Glam": fullGlam,
//   "Bridal Make-Up": bridal,
//   "Debut Make-Up": debut,
//   "Editorial Look": editorial,
//   "Home Service": homeService,
// }

// export default function UserHomePage({
//   setPage,
//   stats,
//   services = [],
//   setEditingBooking,
// }) {
//   const handleSelect = () => {
//     if (setEditingBooking) setEditingBooking(null)
//     setPage("booking")
//   }

//   return (
//     <main className="page-container">
//       <Hero
//         setPage={setPage}
//         stats={stats}
//         setEditingBooking={setEditingBooking}
//       />

//       <section className="section-block">
//         <div className="section-title">
//           <h2>Our Make-Up Services</h2>
//           <p>Choose from our curated beauty packages for every occasion.</p>
//         </div>

//         <div className="services-grid">
//           {services.map((service) => (
//             <ServiceCard
//               key={service.id}
//               service={{
//                 ...service,
//                 image: serviceImages[service.name] || naturalGlam,
//               }}
//               onSelect={handleSelect}
//             />
//           ))}
//         </div>
//       </section>
//     </main>
//   )
// }

import Hero from "../../components/Hero"
import ServiceCard from "../../components/ServiceCard"

// IMPORT ALL THE PHOTOS YOU WANT TO USE
import img1 from "../../assets/services/IMG_0058.JPG"
import img2 from "../../assets/services/IMG_0477.jpg"
import img3 from "../../assets/services/IMG_0483.jpg"
import img4 from "../../assets/services/IMG_0975.jpg"
import img5 from "../../assets/services/IMG_0994.jpg"
import img6 from "../../assets/services/IMG_1005.jpg"
import img7 from "../../assets/services/IMG_1082.PNG"
import img8 from "../../assets/services/IMG_1892.jpg"
import img9 from "../../assets/services/IMG_1912.JPG"
import img10 from "../../assets/services/IMG_3571.jpg"
import img11 from "../../assets/services/IMG_3612.JPG"
import img12 from "../../assets/services/IMG_4023.jpg"
import img13 from "../../assets/services/IMG_4042.jpg"
import img14 from "../../assets/services/IMG_4086.jpg"
import img15 from "../../assets/services/IMG_6019.JPG"
import img16 from "../../assets/services/IMG_6036.JPG"
import img17 from "../../assets/services/IMG_6135.JPG"
import img18 from "../../assets/services/IMG_6144.JPG"
import img19 from "../../assets/services/IMG_6155.JPG"
import img20 from "../../assets/services/IMG_9214.jpg"
import img21 from "../../assets/services/mee.jpg"

// MANUALLY CHOOSE WHICH PHOTOS BELONG TO EACH SERVICE
const serviceImages = {
  "Natural Glam": [img1, img8,img14],
  "Full Glam": [img12, img9],
  "Bridal Make-Up": [img13, img15, img16],
  "Debut Make-Up": [img20,img10],
  "Editorial Look": [img2, img7],
  "Home Service": [img4, img5, img6],
  "Graduation Pictorial Look": [img11,img17,img18,img19],
  "Pageant Make-Up": [img21],
}

export default function UserHomePage({
  setPage,
  stats,
  services = [],
  setEditingBooking,
}) {
  const handleSelect = () => {
    if (setEditingBooking) setEditingBooking(null)
    setPage("booking")
  }

  return (
    <main className="page-container">
      <Hero
        setPage={setPage}
        stats={stats}
        setEditingBooking={setEditingBooking}
      />

      <section className="section-block">
        <div className="section-title">
          <h2>Our Make-Up Services</h2>
          <p>Choose from our curated beauty packages for every occasion.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={{
                ...service,
                images: serviceImages[service.name] || [img1],
              }}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </section>
    </main>
  )
}