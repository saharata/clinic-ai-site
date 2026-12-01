import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import MobileMenu from "../../MobileMenu";
import LineLink from "../../LineLink";
import { clinics, hhmm, thaiDays } from "../../clinicHours";
import {
  doctorUrl,
  hospital,
  hospitalJsonLd,
  orcidUrl,
  physicianJsonLd,
  publications,
  scholarlyArticles,
  siteUrl,
} from "../../doctorData";
import { symptoms } from "../../symptoms/symptomsData";

const lineUrl = "https://lin.ee/7Y8onWN";
const phoneDisplay = "065-480-8771";
const phoneTel = "tel:0654808771";
const channelUrl = "https://www.youtube.com/@saharatau";

const title = "นพ. สหรัฐ อังศุมาศ ประสาทแพทย์ สหวรรณคลินิก และ รพ.แพทย์รังสิต";
const description =
  "ประวัติ คุณวุฒิ และสถานที่ออกตรวจของ นพ. สหรัฐ อังศุมาศ ประสาทแพทย์ " +
  "ตรวจที่สหวรรณคลินิก นนทบุรี (พุธและศุกร์ 17:00–20:00 น.) และแผนกอายุรกรรมระบบประสาท โรงพยาบาลแพทย์รังสิต ปทุมธานี · " +
  "เชี่ยวชาญ MS NMOSD ไมเกรน FND · แพทยศาสตรบัณฑิตเกียรตินิยม Ph.D. 2 สาขา";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: doctorUrl,
    languages: { th: doctorUrl, en: `${siteUrl}/en/doctors/saharat-aungsumart`, "x-default": doctorUrl },
  },
  openGraph: {
    type: "profile",
    locale: "th_TH",
    url: doctorUrl,
    siteName: "สหวรรณคลินิก",
    title,
    description,
    images: [{ url: "/doctor1.jpg", width: 700, height: 900, alt: "นพ. สหรัฐ อังศุมาศ ประสาทแพทย์" }],
  },
};

const neuro = clinics.find((c) => c.key === "neuro")!;
const neuroHours = `${neuro.days.map((d) => thaiDays[d]).join(" และ ")} ${hhmm(neuro.open)}–${hhmm(neuro.close)} น.`;

// คำถามที่คนค้นหาบ่อย ("หมอสหรัฐตรวจที่ไหน") — ตอบตรงๆ ให้ Google และ AI ยกไปตอบได้
const placeFaq = [
  {
    q: "นพ. สหรัฐ อังศุมาศ ตรวจที่ไหนบ้าง",
    a:
      `ตรวจ 2 แห่ง คือ สหวรรณคลินิก นนทบุรี วัน${neuroHours} และ${hospital.department} ${hospital.name} ` +
      `(ทั้ง ${hospital.sites.join(" และ ")}) อำเภอลำลูกกา จังหวัดปทุมธานี`,
  },
  {
    q: "นัดตรวจกับ นพ. สหรัฐ ที่โรงพยาบาลแพทย์รังสิตอย่างไร",
    a:
      `ดูวันออกตรวจและจองคิวได้ที่หน้าแพทย์ของโรงพยาบาล ${hospital.doctorUrl} ` +
      `หรือโทร Call Center ${hospital.phoneDisplay} หรือ LINE @patrangsit`,
  },
  {
    q: "นัดตรวจกับ นพ. สหรัฐ ที่สหวรรณคลินิกอย่างไร",
    a: `นัดผ่าน LINE https://lin.ee/7Y8onWN หรือโทร ${phoneDisplay} คลินิกประสาทเปิดวัน${neuroHours}`,
  },
  {
    q: "นพ. สหรัฐ อังศุมาศ เชี่ยวชาญโรคอะไร",
    a:
      "ประสาทแพทย์ (อายุรศาสตร์ประสาทวิทยา) เชี่ยวชาญโรคปลอกประสาทเสื่อมแข็ง (MS) NMOSD ภูมิคุ้มกันของระบบประสาท " +
      "ไมเกรนและปวดศีรษะ โรคทางระบบประสาทที่ทำงานผิดปกติ (FND) เวียนศีรษะ โรคลมชัก และโรคหลอดเลือดสมอง",
  },
];

const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": doctorUrl,
      url: doctorUrl,
      name: title,
      inLanguage: "th",
      mainEntity: {
        ...physicianJsonLd,
        image: `${siteUrl}/doctor1.jpg`,
        worksFor: [{ "@type": "MedicalClinic", "@id": `${siteUrl}/#clinic`, name: "สหวรรณคลินิก", url: siteUrl }, hospitalJsonLd],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${doctorUrl}#faq`,
      mainEntity: placeFaq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "ทีมแพทย์", item: `${siteUrl}/#doctors` },
        { "@type": "ListItem", position: 3, name: "นพ. สหรัฐ อังศุมาศ", item: doctorUrl },
      ],
    },
    ...scholarlyArticles,
  ],
};

export default function DoctorProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <header className="navbar">
        <div className="container nav-inner">
          <Link href="/" className="brand">
            <div className="brand-badge" aria-hidden="true">N</div>
            <div>
              <div className="brand-title">สหวรรณคลินิก</div>
              <div className="brand-subtitle">คลินิกเวชกรรมเด็กและระบบประสาท</div>
            </div>
          </Link>
          <nav className="nav-links">
            <Link href="/">หน้าแรก</Link>
            <Link href="/symptoms">อาการที่พบบ่อย</Link>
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
        <section className="hero small">
          <div className="container">
            <nav aria-label="ตำแหน่งของหน้านี้" className="breadcrumb">
              <ol>
                <li>
                  <Link href="/">หน้าแรก</Link>
                </li>
                <li>
                  <Link href="/#doctors">ทีมแพทย์</Link>
                </li>
                <li aria-current="page">นพ. สหรัฐ อังศุมาศ</li>
              </ol>
            </nav>
            <div className="profile-grid">
              <div>
                <p className="eyebrow">ประสาทแพทย์ (อายุรกรรมโรคระบบประสาท)</p>
                <h1 className="hero-title">นพ. สหรัฐ อังศุมาศ</h1>
                <p className="hero-text narrow">
                  ดูแลผู้ป่วยที่มีอาการทางระบบประสาท เช่น ปวดศีรษะ ไมเกรน เวียนศีรษะ ชัก ชา อ่อนแรง
                  และโรคระบบประสาทที่ต้องติดตามต่อเนื่อง
                </p>
                <p className="profile-hours">
                  ตรวจที่สหวรรณคลินิก <strong>วัน{neuroHours}</strong>
                  <br />
                  และที่{hospital.department} <strong>{hospital.name}</strong>
                </p>
                <div className="hero-actions">
                  <LineLink message="สวัสดี สนใจนัดตรวจกับ นพ. สหรัฐ (คลินิกประสาท)" className="btn btn-line big">
                    นัดตรวจผ่าน LINE
                  </LineLink>
                  <a href={phoneTel} className="btn btn-call big">
                    โทร {phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="doctor-photo-card">
                <Image
                  src="/doctor1.jpg"
                  alt="นพ. สหรัฐ อังศุมาศ ประสาทแพทย์"
                  width={700}
                  height={900}
                  className="doctor-photo"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="where" aria-labelledby="where-h">
          <div className="container">
            <div className="section-head">
              <h2 id="where-h">ตรวจกับหมอได้ที่ไหน</h2>
              <p>นพ. สหรัฐ ออกตรวจ 2 แห่ง เลือกที่ที่สะดวกได้</p>
            </div>
            <div className="cards two">
              <div className="card">
                <h3>สหวรรณคลินิก · นนทบุรี</h3>
                <p>
                  คลินิกระบบประสาท วัน{neuroHours}
                  <br />
                  101 หมู่บ้านประชานิเวศน์ 3 ถนนประชานิเวศน์ ต.ท่าทราย อ.เมืองนนทบุรี จ.นนทบุรี
                </p>
                <div className="card-actions">
                  <LineLink message="สวัสดี สนใจนัดตรวจกับ นพ. สหรัฐ (คลินิกประสาท)" className="btn btn-line">
                    นัดผ่าน LINE
                  </LineLink>
                  <a href={phoneTel} className="btn btn-call">
                    โทร {phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="card">
                <h3>{hospital.name} · ปทุมธานี</h3>
                <p>
                  {hospital.department} ({hospital.sites.join(" และ ")})
                  <br />
                  {hospital.address}
                  <br />
                  ดูวันออกตรวจและจองคิวได้ที่หน้าแพทย์ของโรงพยาบาล
                </p>
                <div className="card-actions">
                  <a href={hospital.bookingUrl} target="_blank" rel="noreferrer" className="btn btn-dark">
                    ดูตารางและจองที่ รพ.แพทย์รังสิต
                  </a>
                  <a href={hospital.phoneTel} className="btn btn-call">
                    โทร {hospital.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
            <div className="faq-list profile-faq">
              {placeFaq.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container cards two">
            <div className="card">
              <h2 className="profile-h2">คุณวุฒิ</h2>
              <ul className="profile-list">
                {physicianJsonLd.hasCredential.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}</strong>
                    <span>{c.recognizedBy.name}</span>
                  </li>
                ))}
              </ul>
              <p className="profile-note">
                เลขใบอนุญาตประกอบวิชาชีพเวชกรรม ว.39183 ·{" "}
                <a href={hospital.doctorUrl} target="_blank" rel="noreferrer">
                  หน้าแพทย์ที่ รพ.แพทย์รังสิต
                </a>
              </p>
              <p className="profile-note">
                ตัวตนนักวิจัยตรวจสอบได้ที่{" "}
                <a href={orcidUrl} target="_blank" rel="noreferrer">
                  ORCID 0000-0002-8183-348X
                </a>
              </p>
            </div>

            <div className="card">
              <h2 className="profile-h2">ความเชี่ยวชาญ</h2>
              <ul className="profile-list">
                {physicianJsonLd.knowsAbout.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <h2>ผลงานวิชาการตีพิมพ์</h2>
              <p>บทความวิจัยที่ตรงกับงานของคลินิก (MS, NMOSD และภูมิคุ้มกันของระบบประสาท)</p>
            </div>
            <ul className="profile-pubs">
              {[...publications]
                .sort((a, b) => Number(b.year) - Number(a.year))
                .map((p) => (
                  <li key={p.title} lang="en">
                    <span className="profile-pub-year">{p.year}</span>
                    <span>
                      <strong>{p.title}</strong>
                      <span className="profile-pub-journal">{p.journal}</span>
                    </span>
                  </li>
                ))}
            </ul>
            <p className="profile-note">
              รายการทั้งหมดดูได้ที่{" "}
              <a href={orcidUrl} target="_blank" rel="noreferrer">
                ORCID
              </a>
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>ความรู้จากหมอ</h2>
              <p>วิดีโอและคำอธิบายอาการทางระบบประสาทที่พบบ่อย</p>
            </div>
            <ul className="symptom-related">
              {symptoms.map((s) => (
                <li key={s.slug}>
                  <Link href={`/symptoms/${s.slug}`}>
                    <span aria-hidden="true">{s.icon}</span> {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ms">MS · NMOSD ดูแลตัวเองได้ รู้สิทธิไม่ให้ขาด</Link>
              </li>
            </ul>
            <p>
              <a href={channelUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                ช่อง YouTube ของหมอ
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h2 className="footer-title">สหวรรณคลินิก</h2>
            <p>คลินิกเวชกรรมเด็กและระบบประสาท</p>
            <p>101 หมู่บ้านประชานิเวศน์ 3 ถนนประชานิเวศน์ ต.ท่าทราย อ.เมืองนนทบุรี จ.นนทบุรี 11000</p>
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
                <Link href="/">กลับหน้าแรก</Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
