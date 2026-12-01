import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ClinicStatus from "./ClinicStatus";
import { doctorPath, hospital, physicianJsonLd, publicationsJsonLd } from "./doctorData";
import PrepareChecklist from "./PrepareChecklist";
import VisitJourney from "./VisitJourney";
import MobileMenu from "./MobileMenu";
import { diseases3d } from "./understand/diseases3d";
import StrokeFlipCards from "./stickline/StrokeFlipCards";
import Tilt3D from "./Tilt3D";
import HotQuestions from "./HotQuestions";
import LineLink from "./LineLink";

const lineUrl = "https://lin.ee/7Y8onWN";
const facebookUrl = "https://facebook.com/saharat.aungsumart.52";
const phoneDisplay = "065-480-8771";
const phoneTel = "tel:0654808771";

// พิกัดคลินิก (จาก Google Maps) — TODO: อาจารย์ใส่ที่อยู่เต็มเป็นข้อความได้ทีหลัง
const clinicLat = "13.872989003444337";
const clinicLng = "100.53161461121242";
const clinicAddress =
  "101 หมู่บ้านประชานิเวศน์ 3 ถนนประชานิเวศน์ ต.ท่าทราย อ.เมืองนนทบุรี จ.นนทบุรี 11000";
const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${clinicLat},${clinicLng}`;
const mapEmbedSrc = `https://www.google.com/maps?q=${clinicLat},${clinicLng}&z=16&hl=th&output=embed`;

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.sahawanclinic.clinic/#clinic",
  name: "สหวรรณคลินิก — คลินิกเวชกรรมเด็กและระบบประสาท",
  url: "https://www.sahawanclinic.clinic",
  image: "https://www.sahawanclinic.clinic/place.jpg",
  telephone: "+66654808771",
  medicalSpecialty: ["Neurology", "Pediatric"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "101 หมู่บ้านประชานิเวศน์ 3 ถนนประชานิเวศน์ ตำบลท่าทราย",
    addressLocality: "อำเภอเมืองนนทบุรี",
    addressRegion: "นนทบุรี",
    postalCode: "11000",
    addressCountry: "TH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinicLat,
    longitude: clinicLng,
  },
  hasMap: mapsDirectionsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Saturday"],
      opens: "17:00",
      closes: "20:00",
      description: "คลินิกเด็ก (กุมารเวช)",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Wednesday", "Friday"],
      opens: "17:00",
      closes: "20:00",
      description: "คลินิกระบบประสาท (ผู้ใหญ่)",
    },
  ],
  // ช่องทางทางการของคลินิก ช่วยให้ Google เชื่อมเว็บ แผนที่ และช่องเหล่านี้เป็นคลินิกเดียวกัน
  sameAs: [facebookUrl, "https://www.youtube.com/@saharatau", lineUrl],
  identifier: {
    "@type": "PropertyValue",
    name: "ใบอนุญาตประกอบกิจการสถานพยาบาล",
    value: "12102000863",
  },
  // E-E-A-T: ผูกคลินิกกับแพทย์ผู้เชี่ยวชาญ (ข้อมูลอยู่ใน app/doctorData.ts)
  physician: physicianJsonLd,
};


const faqs = [
  {
    q: "คลินิกเปิดทำการวันไหน เวลาอะไรบ้าง",
    a: "คลินิกเด็ก (กุมารเวช) เปิดวันจันทร์และวันเสาร์ เวลา 17:00–20:00 น. ส่วนคลินิกระบบประสาทสำหรับผู้ใหญ่ โดย นพ. สหรัฐ อังศุมาศ เปิดวันพุธและวันศุกร์ เวลา 17:00–20:00 น. แนะนำให้นัดหมายล่วงหน้าผ่าน LINE หรือโทร 065-480-8771 เพื่อลดเวลารอ",
  },
  {
    q: "คลินิกอยู่ที่ไหน เดินทางอย่างไร",
    a: "คลินิกตั้งอยู่เลขที่ 101 หมู่บ้านประชานิเวศน์ 3 ถนนประชานิเวศน์ ตำบลท่าทราย อำเภอเมืองนนทบุรี จังหวัดนนทบุรี 11000 สามารถกดปุ่ม “ขอเส้นทางใน Google Maps” บนหน้าเว็บเพื่อนำทางได้ทันที",
  },
  {
    q: "นพ. สหรัฐ อังศุมาศ ตรวจที่โรงพยาบาลด้วยไหม",
    a: "นอกจากสหวรรณคลินิก (พุธและศุกร์ 17:00–20:00 น.) นพ. สหรัฐ อังศุมาศ ยังออกตรวจที่แผนกอายุรกรรมระบบประสาท โรงพยาบาลแพทย์รังสิต และโรงพยาบาลแพทย์รังสิต 2 อำเภอลำลูกกา จังหวัดปทุมธานี ดูวันออกตรวจและจองคิวได้ที่ https://www.patrangsit.com/doctors/dr-saharat-aungsumart หรือโทร Call Center 02-998-9999",
  },
  {
    q: "นัดหมายเข้าตรวจอย่างไร",
    a: "นัดหมายได้ 2 ช่องทาง คือ แอด LINE ของคลินิกเพื่อสอบถามและจองเวลา หรือโทรนัดที่เบอร์ 065-480-8771 ในเวลาทำการ",
  },
  {
    q: "อาการแบบไหนควรพบประสาทแพทย์",
    a: "อาการที่ควรปรึกษาประสาทแพทย์ เช่น ปวดศีรษะเรื้อรังหรือปวดศีรษะรุนแรงผิดปกติ ไมเกรน เวียนศีรษะ มือเท้าชาหรืออ่อนแรง ชัก เกร็งกระตุก มือสั่น เดินเซ หลงลืมผิดปกติ หากมีอาการเฉียบพลัน เช่น แขนขาอ่อนแรงครึ่งซีก ปากเบี้ยว พูดไม่ชัด ควรไปห้องฉุกเฉินทันที",
  },
  {
    q: "ปวดศีรษะหรือไมเกรนแบบไหนที่ควรมาตรวจ",
    a: "ควรมาตรวจเมื่อปวดศีรษะบ่อยขึ้นหรือรุนแรงขึ้นกว่าเดิม ปวดจนรบกวนการใช้ชีวิตหรือการทำงาน ใช้ยาแก้ปวดบ่อยแต่ไม่ดีขึ้น หรือมีอาการร่วม เช่น ตามัว อาเจียนพุ่ง ชา อ่อนแรง ประสาทแพทย์จะช่วยวินิจฉัยชนิดของอาการปวดศีรษะและวางแผนการดูแลที่เหมาะสม",
  },
  {
    q: "FND หรือโรคทางระบบประสาทที่ทำงานผิดปกติ (Functional Neurological Disorder) คืออะไร",
    a: "FND คือภาวะที่ระบบประสาททำงานผิดจังหวะ ทั้งที่โครงสร้างสมองและเส้นประสาทไม่ได้เสียหาย เปรียบเหมือนซอฟต์แวร์ทำงานผิดพลาด ไม่ใช่ฮาร์ดแวร์พัง อาการเป็นจริง เช่น อ่อนแรง เดินผิดปกติ สั่น ชา หรือชักที่ไม่ใช่ลมชัก แม้ผลตรวจ MRI หรือเลือดจะปกติก็ไม่ได้แปลว่าไม่มีอะไร การวินิจฉัยอาศัยสัญญาณเฉพาะจากการตรวจร่างกาย และดูแลได้ด้วยความเข้าใจกลไกของโรคร่วมกับทีมสหสาขา ผู้ที่สงสัยว่ามีอาการควรพบประสาทแพทย์เพื่อประเมิน",
  },
  {
    q: "โรค MS (ปลอกประสาทเสื่อมแข็ง) และ NMOSD คืออะไร ต่างกันอย่างไร",
    a: "MS (Multiple Sclerosis) และ NMOSD (Neuromyelitis Optica Spectrum Disorder) เป็นกลุ่มโรคที่ระบบภูมิคุ้มกันทำลายปลอกประสาทในระบบประสาทส่วนกลาง ทำให้เกิดอาการ เช่น ตามัว ชา อ่อนแรง เดินเซ ทั้งสองโรคมีลักษณะและแนวทางดูแลต่างกัน จึงต้องอาศัยการวินิจฉัยแยกที่แม่นยำโดยประสาทแพทย์ ร่วมกับการตรวจ MRI และการตรวจเลือดเฉพาะ เพราะเป็นโรคเรื้อรังที่ต้องติดตามอาการต่อเนื่องระยะยาว หากมีอาการทางระบบประสาทที่สงสัย ควรปรึกษาแพทย์เพื่อประเมินและวางแผนดูแล",
  },
  {
    q: "พาเด็กมาตรวจสุขภาพและฉีดวัคซีนได้ไหม",
    a: "ได้ คลินิกเด็กดูแลสุขภาพเด็กทั่วไป เช่น ไข้ ไอ ท้องเสีย ตรวจการเจริญเติบโตและพัฒนาการ รวมถึงให้คำปรึกษาและบริการวัคซีนตามช่วงวัย โดยกุมารแพทย์",
  },
  {
    q: "มีระบบติดตามอาการต่อเนื่องหรือไม่",
    a: "มี คลินิกมีระบบติดตามอาการต่อเนื่องผ่าน LINE และระบบช่วยจัดการข้อมูล เหมาะสำหรับผู้ป่วยโรคทางระบบประสาทที่ต้องดูแลและติดตามอาการในระยะยาว",
  },
  {
    q: "ควรเตรียมอะไรมาบ้างก่อนพบแพทย์",
    a: "แนะนำให้นำบัตรประชาชน ยาหรือรายการยาที่ใช้อยู่ ผลตรวจหรือเอกสารทางการแพทย์เดิม (ถ้ามี) และจดบันทึกอาการ เช่น เริ่มเป็นเมื่อไร ความถี่ และสิ่งกระตุ้น มาด้วย เพื่อให้แพทย์ประเมินได้ครบถ้วน",
  },
];

// คลิปแนะนำคลินิก (เก็บใน public/video) — VideoObject ช่วยให้ขึ้นในผลค้นหาวิดีโอของ Google
const introVideo = {
  src: "/video/sahawan-intro.mp4",
  poster: "/video/sahawan-intro.jpg",
  captions: "/video/sahawan-intro.th.vtt", // คำบรรยาย ถอดจากเสียงในคลิป — แก้ไฟล์นี้ถ้าคำพูดในคลิปเปลี่ยน
};
const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "รู้จักสหวรรณคลินิก คลินิกเด็กและระบบประสาท นนทบุรี",
  description:
    "แนะนำสหวรรณคลินิก ประชานิเวศน์ 3 นนทบุรี แพทย์ บริการคลินิกเด็กและคลินิกระบบประสาท และเวลาทำการ",
  thumbnailUrl: `https://www.sahawanclinic.clinic${introVideo.poster}`,
  contentUrl: `https://www.sahawanclinic.clinic${introVideo.src}`,
  uploadDate: "2026-10-23",
  duration: "PT56S",
  inLanguage: "th",
};

// ส่วน "ความรู้พื้นฐานระบบประสาท" ในหน้าแรก — ลิงก์ไปหน้าความรู้แต่ละหน้า
const knowledge = [
  {
    href: "/stickline#faint-seizure",
    icon: "/stickline/icons/prop_clock.png",
    title: "เป็นลม หรือ ชัก",
    text: "แยกจากสามช่วง สี่สิ่งที่คนรอบข้างทำได้ พร้อมนาฬิกาจับเวลา",
  },
  {
    href: "/stickline#er-check",
    icon: "/stickline/icons/prop_hospital.png",
    title: "ไปห้องฉุกเฉิน หรือนัดหมอ",
    text: "ตอบทีละขั้น ใช้เกณฑ์เดียวกับหน้าอาการของคลินิก",
  },
  {
    href: "/symptoms",
    icon: "/stickline/icons/pose_headache.png",
    title: "อาการที่พบบ่อย",
    text: "ปวดศีรษะ เวียนศีรษะ มือชา ลมชัก หูอื้อ กล้ามเนื้อกระตุก พร้อมวิดีโอ",
  },
  {
    href: "/ms",
    icon: "/stickline/icons/prop_brain.png",
    title: "MS · NMOSD",
    text: "ปลอกประสาทในภาพเดียว ดูแลตัวเอง และสิทธิประกันสังคม",
  },
  {
    href: "/brain60",
    icon: "/stickline/icons/pose_doctor.png",
    title: "สมองใน 60 วินาที",
    text: "ประสาทแพทย์ตอบ 1 คำถาม ทุกสัปดาห์ อ่านจบในหนึ่งนาที",
  },
  {
    href: "/stickline/quiz",
    icon: "/stickline/icons/pose_think.png",
    title: "แบบฝึก: คนนี้เป็นลมหรือชัก",
    text: "ทาย 6 ข้อ พร้อมคำอธิบายทุกข้อ แชร์คะแนนให้คนในบ้านลองได้",
  },
];

// ให้ Google รู้ว่าเว็บมีช่องค้นหา (sitelinks search box)
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "สหวรรณคลินิก",
  url: "https://www.sahawanclinic.clinic",
  inLanguage: "th",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: "https://www.sahawanclinic.clinic/search?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.sahawanclinic.clinic",
    languages: {
      th: "https://www.sahawanclinic.clinic",
      en: "https://www.sahawanclinic.clinic/en",
      "x-default": "https://www.sahawanclinic.clinic",
    },
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      {publicationsJsonLd.map((pub, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pub) }}
        />
      ))}

      <header className="navbar">
        <div className="container nav-inner">
          <div className="brand">
            <div className="brand-badge" aria-hidden="true">N</div>
            <div>
              <div className="brand-title">สหวรรณคลินิก</div>
              <div className="brand-subtitle">คลินิกเวชกรรมเด็กและระบบประสาท</div>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#services">บริการ</a>
            <a href="#hours">เวลาทำการ</a>
            <a href="#vaccine">ราคาวัคซีนเด็ก</a>
            <a href="#knowledge">ความรู้ระบบประสาท</a>
            <details className="nav-dd">
              <summary>เข้าใจโรค</summary>
              <ul>
                <li>
                  <Link href="/understand">ทั้งหมด · ภาพสามมิติ</Link>
                </li>
                {diseases3d.map((d) => (
                  <li key={d.id}>
                    <Link href={`/understand#${d.id}`}>{d.menu}</Link>
                  </li>
                ))}
              </ul>
            </details>
            <Link href="/learn">Body 101</Link>
            <a href="/cyber">Cyber 101</a>
            <a href="#doctors">แพทย์</a>
            <a href="#location">สถานที่</a>
            <a href="#faq">คำถามที่พบบ่อย</a>
            <a href="#contact">ติดต่อ</a>
            <Link href="/ai" className="btn btn-outline">
              AI Tools
            </Link>
            <a href={phoneTel} className="btn btn-call">
              โทร {phoneDisplay}
            </a>
            <a href={lineUrl} target="_blank" rel="noreferrer" className="btn btn-line">
              แอด LINE
            </a>
            <MobileMenu />
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>

      <ClinicStatus mapsUrl={mapsDirectionsUrl} />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">สหวรรณคลินิก · ดูแลโดยแพทย์ พร้อมระบบติดตามต่อเนื่อง</p>
            <h1 className="hero-title">คลินิกเวชกรรมเด็กและระบบประสาท</h1>
            <p className="hero-text">
              ดูแลสุขภาพเด็กทั่วไปและปัญหาระบบประสาท เช่น ปวดศีรษะ เวียนศีรษะ ชัก ชา
              อ่อนแรง และการติดตามอาการอย่างต่อเนื่องผ่าน LINE และระบบ AI
            </p>

            <div className="hero-actions">
              <a href={lineUrl} target="_blank" rel="noreferrer" className="btn btn-line big">
                ปรึกษา / นัดตรวจผ่าน LINE
              </a>
              <a href={phoneTel} className="btn btn-call big">
                โทร {phoneDisplay}
              </a>
            </div>

            <div className="hero-actions secondary">
              <a href="#hours" className="btn btn-outline big">
                ดูเวลาทำการ
              </a>
              <a href="#services" className="btn btn-outline big">
                ดูบริการคลินิก
              </a>
            </div>
            <HotQuestions />
          </div>

          <div className="hero-side">
            <Tilt3D>
            <div className="doctor-photo-card">
                <Image
                  src="/doctor1.jpg"
                  alt="คุณหมอ สหรัฐ อังศุมาศ"
                  width={700}
                  height={900}
                  className="doctor-photo"
                  priority
                />
              </div>
            </Tilt3D>

            <div className="hero-card">
              <h2 className="hero-card-title">จุดเด่นของคลินิก</h2>
              <ul>
                <li>ดูแลทั้งกุมารแพทย์ทั่วไปและประสาทแพทย์</li>
                <li>ติดตามอาการต่อเนื่องผ่าน LINE</li>
                <li>มีระบบ AI ช่วยสรุปและจัดการข้อมูล</li>
                <li>เหมาะสำหรับผู้ป่วยที่ต้องติดตามอาการระยะยาว</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">บริการหลัก</p>
            <h2>บริการของคลินิก</h2>
            <p>
              แยกเป็น 2 กลุ่มชัดเจน เพื่อให้ผู้ป่วยเข้าใจง่ายและติดต่อได้ตรงความต้องการ
            </p>
          </div>

          <div className="cards two">
            <div className="card">
              <h3>กุมารแพทย์ทั่วไป</h3>
              <p>
                ดูแลสุขภาพเด็กทั่วไป เช่น ไข้ ไอ ท้องเสีย วัคซีน การเจริญเติบโต
                และพัฒนาการเด็ก
              </p>
              <p className="card-hours">เปิดทำการ จันทร์ &amp; เสาร์ 17:00–20:00 น.</p>
              <div className="card-actions">
                <a href="#vaccine" className="btn btn-dark">
                  ดูราคาวัคซีนเด็ก
                </a>
                <LineLink message="สวัสดี สนใจนัดตรวจคลินิกเด็ก" className="btn btn-line">
                  นัดหมายผ่าน LINE
                </LineLink>
                <Link href="/pediatric" className="btn btn-outline">
                  ข้อมูลคลินิกเด็ก
                </Link>
              </div>
            </div>

            <div className="card">
              <h3>ประสาทแพทย์</h3>
              <p>
                ดูแลอาการทางระบบประสาท เช่น ปวดศีรษะ ไมเกรน เวียนศีรษะ ชัก ชา
                อ่อนแรง Parkinson&apos;s และภาวะสมองเสื่อม
              </p>
              <p className="card-hours">เปิดทำการ พุธ &amp; ศุกร์ 17:00–20:00 น.</p>
              <div className="card-actions">
                <LineLink message="สวัสดี สนใจนัดตรวจคลินิกประสาท" className="btn btn-line">
                  นัดหมายผ่าน LINE
                </LineLink>
                <a href={phoneTel} className="btn btn-outline">
                  โทรนัด
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="knowledge" className="section alt" aria-labelledby="knowledge-h">
        <div className="container sl-page">
          <div className="section-head">
            <p className="eyebrow">ความรู้จากประสาทแพทย์</p>
            <h2 id="knowledge-h">ความรู้พื้นฐานระบบประสาท</h2>
            <p>อธิบายด้วยภาพวาดเส้นเข้าใจง่าย โดย นพ. สหรัฐ อังศุมาศ ประสาทแพทย์</p>
          </div>
          <div className="ud-home">
            <Link href="/understand" className="btn btn-dark big">
              เข้าใจโรคด้วยภาพสามมิติ
            </Link>
            <span className="ud-home-links">
              {diseases3d.map((d) => (
                <Link key={d.id} href={`/understand#${d.id}`}>
                  {d.menu}
                </Link>
              ))}
            </span>
          </div>
          <form action="/search" method="get" role="search" className="srch-inline">
            <label htmlFor="home-q" className="sr-only">
              ค้นหาในเว็บ
            </label>
            <input id="home-q" name="q" type="search" placeholder="ค้นหา เช่น ปวดหัว วัคซีน 4 เดือน เป็นลม" />
            <button type="submit" className="btn btn-dark">
              ค้นหา
            </button>
          </form>
          <details className="kb-dd">
            <summary className="btn btn-dark big">
              <span className="kb-dd-open">แสดงความรู้ทั้งหมด</span>
              <span className="kb-dd-close">ซ่อน</span>
            </summary>

            <h3 className="sl-h3 kb-h3">สัญญาณเตือนสโตรก จำว่า BE FAST</h3>
            <p>มีอาการเหล่านี้แบบเฉียบพลัน ควรไปห้องฉุกเฉินทันที</p>
            <StrokeFlipCards compact />
            <div className="sl-controls">
              <a href="tel:1669" className="btn btn-call">
                โทร 1669
              </a>
              <Link href="/stickline#stroke" className="btn btn-outline">
                ดูภาพเคลื่อนไหวและคำอธิบาย
              </Link>
              <Link href="/stickline/card" className="btn btn-outline">
                พิมพ์บัตรติดตู้เย็น
              </Link>
            </div>

            <ul className="kb-grid">
              {knowledge.map((k) => (
                <li key={k.href}>
                  <Link href={k.href} className="kb-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={k.icon} alt="" width={72} height={72} />
                    <span>
                      <strong>{k.title}</strong>
                      <span>{k.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section id="intro-video" className="section">
        <div className="container intro-video">
          <div className="section-head">
            <p className="eyebrow">วิดีโอแนะนำ</p>
            <h2>รู้จักสหวรรณคลินิกใน 1 นาที</h2>
            <p>หน้าคลินิก แพทย์ทั้งสองท่าน บริการ และเวลาทำการ</p>
          </div>
          {/* preload="none": ไม่โหลดคลิปจนกว่าจะกดเล่น หน้าแรกจึงไม่ช้าลงบนเน็ตมือถือ */}
          <video
            className="intro-video-player"
            controls
            playsInline
            preload="none"
            poster={introVideo.poster}
            width={1280}
            height={720}
            aria-label="วิดีโอแนะนำสหวรรณคลินิก ความยาว 56 วินาที"
          >
            <source src={introVideo.src} type="video/mp4" />
            <track kind="captions" src={introVideo.captions} srcLang="th" label="ไทย" default />
            <a href={introVideo.src}>ดาวน์โหลดวิดีโอแนะนำคลินิก</a>
          </video>
        </div>
      </section>

      <section id="vaccine" className="section alt">
        <div className="container cta-box">
          <div>
            <p className="eyebrow">วัคซีนเด็ก</p>
            <h2>ราคาวัคซีนเด็กตามช่วงอายุ</h2>
            <p>
              ตารางราคาวัคซีนเด็กครบทุกช่วงอายุ ตั้งแต่ 2 เดือน ถึง 12 ปี · ราคารวมค่าแพทย์และค่าบริการแล้ว
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/vaccine" className="btn btn-dark big">
              ดูราคาวัคซีนทั้งหมด
            </Link>
          </div>
        </div>
      </section>

      <section id="hours" className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">เวลาทำการ</p>
            <h2>เปิดทำการ</h2>
            <p>แนะนำให้นัดหมายล่วงหน้าผ่าน LINE หรือโทร เพื่อความสะดวกและลดเวลารอ</p>
          </div>

          <div className="cards two">
            <div className="hours-card">
              <h3>คลินิกเด็ก (กุมารเวช)</h3>
              <ul className="hours-list">
                <li>
                  <span>จันทร์</span>
                  <span>17:00–20:00 น.</span>
                </li>
                <li>
                  <span>เสาร์</span>
                  <span>17:00–20:00 น.</span>
                </li>
              </ul>
            </div>

            <div className="hours-card">
              <h3>คลินิกระบบประสาท (ผู้ใหญ่)</h3>
              <p className="hours-doctor">โดย นพ. สหรัฐ อังศุมาศ · ประสาทแพทย์</p>
              <ul className="hours-list">
                <li>
                  <span>พุธ</span>
                  <span>17:00–20:00 น.</span>
                </li>
                <li>
                  <span>ศุกร์</span>
                  <span>17:00–20:00 น.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="hours-actions">
            <a href={lineUrl} target="_blank" rel="noreferrer" className="btn btn-line big">
              นัดหมายผ่าน LINE
            </a>
            <a href={phoneTel} className="btn btn-call big">
              โทร {phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section id="prepare" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">มาครั้งแรก</p>
            <h2>มาพบหมอ ทำอย่างไร</h2>
          </div>
          <VisitJourney />
          <PrepareChecklist headingLevel={3} />
        </div>
      </section>

      <section id="doctors" className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" lang="en">Our Doctors</p>
            <h2>ทีมแพทย์ของเรา</h2>
            <p>ดูแลผู้ป่วยด้วยแนวทางที่เป็นระบบ เข้าใจง่าย และต่อเนื่อง</p>
          </div>

          <div className="doctor-grid">
            <div className="doctor-card">
              <div className="doctor-image-wrap">
                <Image
                  src="/doctor1.jpg"
                  alt="นพ. สหรัฐ อังศุมาศ ประสาทแพทย์"
                  width={500}
                  height={650}
                  className="doctor-image"
                />
              </div>
              <div className="doctor-content">
                <h3>นพ. สหรัฐ อังศุมาศ</h3>
                <p className="doctor-role">ประสาทแพทย์ (อายุรกรรมโรคระบบประสาท)</p>
                <p>
                  ดูแลผู้ป่วยที่มีอาการทางระบบประสาท เช่น ปวดศีรษะ ไมเกรน เวียนศีรษะ
                  ชัก ชา อ่อนแรง และโรคระบบประสาทที่ต้องติดตามต่อเนื่อง
                </p>
                <p className="doctor-also">
                  ออกตรวจที่{hospital.department} {hospital.name} ปทุมธานี ด้วย ·{" "}
                  <Link href={`${doctorPath}#where`}>ดูสถานที่ออกตรวจ</Link>
                </p>
                <Link href={doctorPath} className="btn btn-outline">
                  ประวัติและคุณวุฒิ<span className="sr-only"> นพ. สหรัฐ อังศุมาศ</span>
                </Link>
              </div>
            </div>

            <div className="doctor-card">
              <div className="doctor-image-wrap">
                <Image
                  src="/doctor2.jpg"
                  alt="พญ. วรรณวรา อังศุมาศ กุมารแพทย์"
                  width={500}
                  height={650}
                  className="doctor-image"
                />
              </div>
              <div className="doctor-content">
                <h3>พญ. วรรณวรา อังศุมาศ</h3>
                <p className="doctor-role">กุมารแพทย์</p>
                <p>
                  ดูแลสุขภาพเด็กทั่วไป การเจริญเติบโต พัฒนาการ วัคซีน
                  และอาการเจ็บป่วยทั่วไปของเด็กในทุกช่วงวัย
                </p>
                <Link href="/pediatric" className="btn btn-outline">
                  คลินิกเด็ก<span className="sr-only"> โดย พญ. วรรณวรา อังศุมาศ</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="location" className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" lang="en">Location</p>
            <h2>สถานที่และการเดินทาง</h2>
            <p>คลินิกออกแบบให้สะอาด สงบ และเหมาะกับการดูแลผู้ป่วยและครอบครัว</p>
          </div>

          <div className="location-grid">
            <div className="place-card">
              {mapEmbedSrc ? (
                <iframe
                  src={mapEmbedSrc}
                  className="map-frame"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="แผนที่คลินิก"
                  allowFullScreen
                />
              ) : (
                <Image
                  src="/place.jpg"
                  alt="สถานที่คลินิก"
                  width={1400}
                  height={900}
                  className="place-image"
                />
              )}
            </div>

            <div className="location-info hero-card">
              <h3>ที่อยู่คลินิก</h3>
              <p>{clinicAddress}</p>
              <ul>
                <li>โทร {phoneDisplay}</li>
                <li>คลินิกเด็ก: จันทร์ &amp; เสาร์ 17:00–20:00 น.</li>
                <li>คลินิกประสาท: พุธ &amp; ศุกร์ 17:00–20:00 น.</li>
              </ul>
              <div className="card-actions top-gap">
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark"
                >
                  ขอเส้นทางใน Google Maps
                </a>
                <a href={phoneTel} className="btn btn-call">
                  โทร {phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="gallery-block top-gap">
            <h3 className="gallery-title">บรรยากาศภายในคลินิก</h3>
            <div className="gallery-grid">
              <Image src="/gallery/g-reception.jpg" alt="จุดต้อนรับของคลินิก" width={1200} height={675} className="gallery-img" />
              <Image src="/gallery/g-kids-corner.jpg" alt="มุมเด็กและที่นั่งรอ" width={1200} height={675} className="gallery-img" />
              <Image src="/gallery/g-pediatric.jpg" alt="การตรวจสุขภาพเด็ก" width={1200} height={675} className="gallery-img" />
              <Image src="/gallery/g-neurology.jpg" alt="การตรวจระบบประสาทผู้ใหญ่" width={1200} height={675} className="gallery-img" />
              <Image src="/gallery/g-vaccine.jpg" alt="การให้คำปรึกษาวัคซีนและพัฒนาการ" width={1200} height={675} className="gallery-img" />
              <Image src="/gallery/g-family.jpg" alt="ครอบครัวผู้รับบริการ" width={1200} height={675} className="gallery-img" />
            </div>
            <p className="vaccine-note">
              * ภาพประกอบสร้างด้วย AI โดยอ้างอิงจากบรรยากาศสถานที่จริงของคลินิก
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-box">
          <div>
            <p className="eyebrow" lang="en">AI for doctors</p>
            <h2>เครื่องมือ AI สำหรับประสาทแพทย์</h2>
            <p>
              เรามีเครื่องมือที่สามารถลงทะเบียนและใช้งานได้ เพื่อช่วยประหยัดเวลาในการดูแลผู้ป่วยและงานคลินิก
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/ai" className="btn btn-dark big">
              เข้าสู่หน้า AI Tools
            </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="section alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" lang="en">FAQ</p>
            <h2>คำถามที่พบบ่อย</h2>
            <p>รวมคำถามที่ผู้ป่วยและผู้ปกครองสอบถามบ่อย หากต้องการสอบถามเพิ่มเติม ทักผ่าน LINE หรือโทรได้เลย</p>
          </div>

          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <div className="hours-actions">
            <a href={lineUrl} target="_blank" rel="noreferrer" className="btn btn-line big">
              สอบถามผ่าน LINE
            </a>
            <a href={phoneTel} className="btn btn-call big">
              โทร {phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      </main>

      <footer id="contact" className="footer">
        <div className="container footer-grid">
          <div>
            <h2 className="footer-title">สหวรรณคลินิก — คลินิกเวชกรรมเด็กและระบบประสาท</h2>
            <p>ดูแลโดยแพทย์ พร้อมระบบติดตามอาการต่อเนื่องผ่าน LINE และ AI</p>
            <p>{clinicAddress}</p>
            <p>ใบอนุญาตประกอบกิจการสถานพยาบาลเลขที่ 12102000863</p>
          </div>

          <div>
            <h3 className="footer-subtitle">ช่องทางติดต่อ</h3>
            <ul className="footer-links">
              <li>
                <a href={phoneTel}>โทร {phoneDisplay}</a>
              </li>
              <li>
                <a href={lineUrl} target="_blank" rel="noreferrer">
                  LINE Official
                </a>
              </li>
              <li>
                <a href={facebookUrl} target="_blank" rel="noreferrer">
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <nav className="mobile-bar" aria-label="ติดต่อคลินิกด่วน">
        <a href={phoneTel} className="mobile-bar-btn call">
          โทร
        </a>
        <a
          href={lineUrl}
          target="_blank"
          rel="noreferrer"
          className="mobile-bar-btn line"
        >
          แอด LINE
        </a>
        <a href="#hours" className="mobile-bar-btn hours">
          เวลาทำการ
        </a>
      </nav>
    </>
  );
}
