"use client";

import Image, { StaticImageData } from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import interactiveLogo from "@/app/images/interactive logo.png";
import trainingRegisterQr from "@/app/images/training-register-qr.png";
import teachersImage from "@/app/images/Teachers.jpg";
import students1Image from "@/app/images/Students1.png";
import students2Image from "@/app/images/Students2.png";
import { ChevronLeft, ChevronRight, Clock3, Layers, Rocket, Sparkles } from "lucide-react";

type Slide = {
  id: string;
  title: string;
  subtitle?: string;
  kicker?: string;
  theme?: "hero" | "final" | "register";
  bullets?: string[];
  panels?: Array<{ heading: string; items: string[] }>;
  timeline?: Array<{ time: string; text: string }>;
  stats?: Array<{ value: string; label: string }>;
  images?: Array<{ src: StaticImageData; title: string; description: string }>;
  callout?: string;
  notice?: string;
  steps?: string[];
  link?: string;
};

const slides: Slide[] = [
  {
    id: "cover",
    kicker: "Шинэ хувилбар",
    title: "Цахим аймаг: суурь платформ дээр шаталж хөгжих загвар",
    subtitle: "Бүхнийг шинээр хөгжүүлэхээс илүүтэй Veritech-ийн суурь платформ, дэд бүтэц, жишиг модуль, хөгжүүлсэн урсгалууд дээр тулгуурлан орон нутгийн хэрэгцээнд нийцүүлэн сайжруулж, шинэ боломжуудыг шат дараатай нэмэх хувилбар.",
    theme: "hero",
  },
  {
    id: "problem",
    title: "1. Гол асуудал",
    subtitle: "Технологи дутаж байгаадаа биш, харин оролцогчид салангид, мэдээлэл тарамдсан, хэрэгцээ нэг урсгалд ордоггүйд асуудал байна.",
    bullets: [
      "Мэдээлэл олон сувгаар тархсан",
      "Иргэдэд ойлгомжтой нэгдсэн цэг дутмаг",
      "Төсөл урт, өртөг өндөр мэт ойлгогддог",
      "Иргэн зөвхөн хэрэглэгч хэвээр үлддэг",
    ],
    callout: "Төв санаа: бүхнийг шинээр бүтээх тухай биш, харин суурь платформ, жишиг модуль, орон нутгийн сайжруулалтаар өсөх тухай.",
  },
  {
    id: "solution",
    title: "2. Шийдлийн логик",
    panels: [
      {
        heading: "Эхний шат",
        items: [
          "Суурь платформ, дэд бүтэц, жишиг модуль ашиглана",
          "2-3 хэрэгцээтэй pilot чиглэл сонгоно",
          "Богино хугацаанд амьд үр дүн гаргана",
        ],
      },
      {
        heading: "Дараагийн шат",
        items: [
          "Иргэд, бизнес, байгууллагууд сайжруулна",
          "Шинэ боломж, шинэ өгөгдөл нэмнэ",
          "Шинэ үйлчилгээнүүдийг шаталж нэвтрүүлнэ",
        ],
      },
    ],
    callout: "Гол санаа: эхлээд нэвтрүүлнэ, дараа нь сайжруулна, цаашид өргөжүүлнэ.",
  },
  {
    id: "why-now",
    title: "3. Citizen developer загвар практикаар батлагдсан",
    bullets: [
      "Манай платформ дээр citizen developer байдлаар систем хөгжүүлсэн бодит туршлага бий",
      "Жишиг модуль дээр тулгуурлаад шинэ хэрэгцээг хурдан нутагшуулах боломж нь харагдсан",
      "Сургалт -> оролцоо -> системийн сайжруулалт гэсэн урсгал практикаар ажилласан",
      "Тиймээс энэ санаачилгын үр дүнд хүрэх боломж илүү ойлгомжтой, бодитой харагдана",
    ],
    timeline: [
      { time: "Практик", text: "Citizen developer байдлаар систем хөгжүүлж, сайжруулж болдгийг бодитоор харуулсан" },
      { time: "Нутагшуулалт", text: "Жишиг модуль, урсгалыг шинэ орон нутаг, шинэ хэрэгцээнд тааруулж болдгийг баталсан" },
      { time: "Оролцоо", text: "Сургууль, байгууллага, иргэдийг хөгжүүлэлтийн орчинтой холбох боломж нь харагдсан" },
      { time: "Хэрэгжих боломж", text: "Иймээс энэ санаачилга зөвхөн онол биш, үр дүнд хүрэх боломжтой загвар" },
    ],
  },
  {
    id: "ekhovd",
    title: "4. Ховд аймгийн E-KHOVD бодит жишээ",
    subtitle: "Citizen developer чиглэлийн оролцоо бодит систем дээр хэрхэн хэрэгжиж болдгийг Ховд аймгийн жишээ тод харуулсан.",
    timeline: [
      { time: "Алхам 1", text: "17 сумын сургуулийн багш нарыг оролцуулж суурь сургалт эхлүүлсэн" },
      { time: "Алхам 2", text: "Манай баг чиглүүлж, орон нутгийн оролцогчидтой хамтран хөгжүүлэлт хийсэн" },
      { time: "Алхам 3", text: "Богино хугацаанд аймгийн үндсэн цахим орчны суурь бүрдсэн" },
      { time: "Үр дүн", text: "Орон нутаг зөв аргачлал, зөв платформтой байхад өөрөө оролцон бүтээж чаддаг нь харагдсан" },
    ],
    callout: "E-KHOVD нь энэ санааг онолоор бус, бодит хэрэгжилтээр баталсан кейс юм.",
  },
  {
    id: "experience",
    title: "5. Бидний бодит туршлага",
    panels: [
      {
        heading: "Дотоод туршлага",
        items: [
          "Инженер бус ажилтнуудыг сургаж хөгжүүлэгч болгосон",
          "Байгууллагын системүүдийг дотооддоо хөгжүүлж, сайжруулсан",
          "Өдөр тутмын өөрчлөлтөө өөрсдөө хийх чадвартай болсон",
        ],
      },
      {
        heading: "Хэрэглэгч байгууллагын туршлага",
        items: [
          "Citizen developer багууд үүссэн",
          "Сайжруулалтыг дотоод оролцогчид тогтмол хийдэг болсон",
          "Хөгжүүлэлтийн хурд, оролцоо, ойлголцол бодитоор өссөн",
        ],
      },
    ],
    stats: [
      { value: "60+", label: "тусдаа системийн хэсэг" },
      { value: "150 орчим", label: "идэвхтэй хөгжүүлэгч" },
      { value: "14 хоног", label: "Анхан шатны хөгжүүлэгч болох дундаж хугацаа" },
    ],
    callout: "Энэ бол зөвхөн концепц биш. Практикт ажилласан туршлага дээр тулгуурласан санал юм.",
  },
  {
    id: "teachers",
    title: "6. Багш, сургагчдаар орон нутагт чадвар суулгах нь",
    panels: [
      {
        heading: "Яагаад энэ бүтэц чухал вэ",
        items: [
          "Нэг удаагийн сургалтаас илүү үржүүлэгч бүтэц бий болгоно",
          "Орон нутагт тасралтгүй суралцах локал суурь үүсгэнэ",
          "Дараагийн иргэн хөгжүүлэгчдийн урсгалыг бий болгоно",
        ],
      },
      {
        heading: "Бодит үр нөлөө",
        items: [
          "Багш, чиглүүлэгчид дараагийн оролцогчдыг бэлтгэнэ",
          "ЕБС, их сургууль, клубийн оролцоо тогтмол болно",
          "Аймагт гаднаас бүрэн хамаарахгүй хөгжлийн чадвар сууна",
        ],
      },
    ],
    images: [
      {
        src: teachersImage,
        title: "Багш, сургагчдын чадавхжуулалт",
        description: "Орон нутагт тасралтгүй үргэлжлэх сургалтын локал суурийг багш, чиглүүлэгчид бүрдүүлдэг.",
      },
      {
        src: students1Image,
        title: "ЕБС ба эрт үеийн оролцоо",
        description: "Сурагчийн түвшнээс эхэлсэн оролцоо нь citizen developer чиглэлийн сонирхлыг эрт бий болгодог.",
      },
      {
        src: students2Image,
        title: "Оюутнаас хөгжүүлэгч рүү",
        description: "Клуб, хакатон, бодит кейс дээр ажиллах орчин нь дараагийн хөгжүүлэгчдийн урсгалыг бий болгоно.",
      },
    ],
    callout: "Нэг багш олон оролцогчийг дараагийн шатанд хүргэдэг учраас энэ бүтэц хамгийн тогтвортой хөрөнгө оруулалт болдог.",
  },
  {
    id: "roles",
    title: "7. Хэн ямар үүрэгтэй оролцох вэ",
    panels: [
      {
        heading: "Төрийн үүрэг",
        items: [
          "Эхний чиглэл, хэрэгцээг тодорхойлох",
          "Оролцооны талбар нээх",
          "Амжилттай шийдлийг дэмжиж нэвтрүүлэх",
        ],
      },
      {
        heading: "Орон нутгийн үүрэг",
        items: [
          "Сайжруулах санал гаргах",
          "Жижиг шийдлүүд дээр оролцох",
          "Шинэ үйлчилгээ санаачлах",
        ],
      },
    ],
    callout: "Төр = захиалагч, холбогч, дэмжигч. Иргэд ба байгууллагууд = сайжруулагч, санаачлагч, хэрэгжүүлэгч.",
  },
  {
    id: "state-link",
    title: "8. Төрийн оролцоог бодит механизмаар холбоно",
    panels: [
      {
        heading: "ХУРДАН төв",
        items: [
          "Иргэдийн асуудал, санал цуглуулах",
          "Анхны чиглүүлэг өгөх",
          "Туршилтын үйлчилгээг танилцуулах",
        ],
      },
      {
        heading: "Сургууль, клуб",
        items: [
          "ЕБС, их дээд сургууль дээр клуб байгуулах",
          "Оюутан, сурагчдыг бодит кейс дээр ажиллуулах",
          "Локал чадварын урсгал бий болгох",
        ],
      },
      {
        heading: "Аймаг, сумын захиалга",
        items: [
          "Зарлагдсан ажлуудад локал багууд оролцох",
          "Шинэ үйлчилгээний санаа санал болгох",
          "Амжилттай шийдлийг хэрэглээнд оруулах",
        ],
      },
    ],
  },
  {
    id: "path",
    title: "9. Хөгжлийн замнал",
    timeline: [
      { time: "1-р шат", text: "Суурь платформ, дэд бүтэц, жишиг модулиудыг шууд ашиглана" },
      { time: "2-р шат", text: "Орон нутгийн хэрэгцээнд тааруулж сайжруулна" },
      { time: "3-р шат", text: "Шинэ модуль, шинэ өгөгдөл, шинэ боломж нэмнэ" },
      { time: "4-р шат", text: "Шинэ үйлчилгээнүүдийг орон нутагтаа санал болгоно" },
      { time: "5-р шат", text: "Өөрөө өсдөг локал экосистем болно" },
    ],
    callout: "Бидний ярьж байгаа зүйл бол урт custom development биш, өсгөх боломжтой платформын замнал.",
  },
  {
    id: "dornogovi",
    title: "10. Дорноговьд эхлэх 3 чиглэл",
    panels: [
      {
        heading: "Бизнес ба үйлчилгээ",
        items: ["Бизнесийн бүртгэл", "Үйлчилгээний танилцуулга", "Санал, сайжруулалтын суваг"],
      },
      {
        heading: "Төрийн мэдээлэл",
        items: ["Нэг цэгийн ойлгомжтой мэдээлэл", "Үйлчилгээний алхам, тайлбар", "Хялбар хандалт"],
      },
      {
        heading: "Оролцоо ба санаачилга",
        items: ["Иргэдийн санал авах", "Асуудал мэдээлэх", "Шинэ үйлчилгээний санаа бүртгэх"],
      },
    ],
    callout: "Эдгээр 3 чиглэл нь төр, бизнес, иргэн гурвыг нэг дор холбох хамгийн ойлгомжтой эхлэл болно.",
  },
  {
    id: "roadmap",
    title: "11. 3-6 сарын зураглал",
    timeline: [
      { time: "1-р сар", text: "Эхний хэрэгцээ, pilot чиглэлүүдээ сонгоно" },
      { time: "2-р сар", text: "Суурь платформ дээр эхний жишиг модулиудыг тохируулна" },
      { time: "3-р сар", text: "2-3 pilot үйлчилгээг туршилтаар ажиллуулна" },
      { time: "4-6 сар", text: "Сайжруулж, шинэ оролцогч ба шинэ үйлчилгээнүүд нэмнэ" },
    ],
    callout: "Эхний зорилго нь төгс систем биш. Харин богино хугацаанд ажиллаж эхэлсэн суурь бий болгох.",
  },
  {
    id: "final",
    title: "Эцсийн санаа",
    subtitle: "Аймаг бүхнийг шинээр хөгжүүлэхгүй. Харин суурь платформ, дэд бүтэц, жишиг модулиуд дээр өөрийн хүмүүс, өөрийн хэрэгцээ, өөрийн оролцоогоороо шат дараатай хөгжүүлнэ.",
    theme: "final",
  },
  {
    id: "register",
    title: "Сургалтад бүртгүүлэх",
    subtitle: "Interactive-ийн сургалтын бүртгэлийн хуудсаар дамжин танилцуулах сургалтад бүртгүүлэх боломжтой.",
    theme: "register",
    notice: "Сонирхож буй байгууллага, баг, хувь хүмүүс сургалтын бүртгэлээр дамжин дараагийн шатны мэдээлэл авах боломжтой.",
    steps: [
      "QR код уншуулж бүртгэлийн хуудсанд орно",
      "Байгууллага эсвэл хувь хүний мэдээллээ бөглөнө",
      "Холбоо барих мэдээллээ үлдээнэ",
    ],
    link: "https://developer.interactive.mn/trainingregister",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
  transition: { duration: 0.35 },
};

function Shell({ slide, index, total, children, exportMode = false }: { slide: Slide; index: number; total: number; children: React.ReactNode; exportMode?: boolean }) {
  return (
    <div className={`relative w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white ${exportMode ? "h-full min-h-0 overflow-hidden" : "min-h-screen"}`}>
      <div className={`mx-auto flex max-w-7xl flex-col ${exportMode ? "h-full min-h-0 px-10 pb-10 pt-10" : "min-h-screen px-6 pb-24 pt-24 md:px-10 md:pb-28 md:pt-28"}`}>
        <div className="mb-8 flex items-start justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Image src={interactiveLogo} alt="Interactive logo" className="h-8 w-auto object-contain md:h-10" priority />
              {slide.kicker ? <div className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-base uppercase tracking-[0.18em] text-slate-300">{slide.kicker}</div> : null}
            </div>
            <div className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">{slide.title}</div>
            {slide.subtitle ? <div className="max-w-4xl text-2xl leading-10 text-slate-300 md:text-[1.65rem] md:leading-[2.8rem]">{slide.subtitle}</div> : null}
          </div>
          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-right md:block">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Слайд</div>
            <div className="text-3xl font-semibold">{index + 1}<span className="text-slate-500">/{total}</span></div>
          </div>
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return <div className="space-y-4">{items.map((item) => <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-xl leading-9 md:text-[1.45rem] md:leading-10">{item}</div>)}</div>;
}

function Timeline({ items, compact = false, emphasize = false }: { items: NonNullable<Slide["timeline"]>; compact?: boolean; emphasize?: boolean }) {
  return <div className="space-y-4">{items.map((item) => <Card key={`${item.time}-${item.text}`} className="border-white/10 bg-white/5 text-white"><CardContent className={compact ? "px-6 py-4" : "p-6"}><div className={`${compact ? "mb-1.5" : "mb-2"} text-lg uppercase tracking-wide text-cyan-300`}>{item.time}</div><div className={emphasize ? "text-[1.7rem] leading-[2.9rem] md:text-[1.85rem] md:leading-[3rem]" : "text-2xl leading-10 md:text-[1.5rem] md:leading-[2.7rem]"}>{item.text}</div></CardContent></Card>)}</div>;
}

function Panels({ items }: { items: NonNullable<Slide["panels"]> }) {
  return <div className={`grid gap-5 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>{items.map((panel) => <Card key={panel.heading} className="border-white/10 bg-white/5 text-white"><CardContent className="p-6"><div className="mb-5 text-3xl font-semibold leading-tight">{panel.heading}</div><BulletList items={panel.items} /></CardContent></Card>)}</div>;
}

function Stats({ items }: { items: NonNullable<Slide["stats"]> }) {
  return <div className="grid gap-5 md:grid-cols-3">{items.map((item) => <Card key={item.label} className="border-white/10 bg-gradient-to-br from-white/10 to-white/5 text-white"><CardContent className="p-8 text-center"><div className="text-4xl font-bold md:text-5xl">{item.value}</div><div className="mt-4 text-xl leading-9 text-slate-300 md:text-[1.35rem] md:leading-10">{item.label}</div></CardContent></Card>)}</div>;
}

function ImageCards({ items }: { items: NonNullable<Slide["images"]> }) {
  return <div className="grid gap-5 lg:grid-cols-3">{items.map((item) => <Card key={item.title} className="overflow-hidden border-white/10 bg-white/5 text-white"><div className="relative h-64 bg-slate-950"><Image src={item.src} alt={item.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" /></div><CardContent className="p-6"><div className="mb-3 text-2xl font-semibold leading-tight">{item.title}</div><div className="text-xl leading-9 text-slate-300 md:text-[1.3rem] md:leading-10">{item.description}</div></CardContent></Card>)}</div>;
}

function Hero({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  const items = [
    { icon: Layers, title: "Суурь платформ", text: "Дэд бүтэц + жишиг модуль" },
    { icon: Rocket, title: "Шаталсан өсөлт", text: "Эхлээд нэвтрүүлнэ, дараа нь сайжруулна" },
    { icon: Sparkles, title: "Орон нутгийн оролцоо", text: "Иргэн, сургууль, бизнес хамт орно" },
  ];

  return (
    <div className={`relative w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white ${exportMode ? "h-full min-h-0 overflow-hidden" : "min-h-screen"}`}>
      <div className={`mx-auto flex max-w-7xl flex-col ${exportMode ? "h-full min-h-0 px-10 pb-10 pt-10" : "min-h-screen px-6 pb-24 pt-24 md:px-10 md:pb-28 md:pt-28"}`}>
        <div className="mb-8 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image src={interactiveLogo} alt="Interactive logo" className="h-8 w-auto object-contain md:h-10" priority />
            {slide.kicker ? <div className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-base uppercase tracking-[0.18em] text-slate-300">{slide.kicker}</div> : null}
          </div>
          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-right md:block">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Слайд</div>
            <div className="text-3xl font-semibold">{index + 1}<span className="text-slate-500">/{total}</span></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-5">
            <div className="max-w-6xl text-5xl font-bold leading-[1.04] md:text-[5.2rem]">{slide.title}</div>
            {slide.subtitle ? <div className="max-w-6xl text-[1.9rem] leading-[2.9rem] text-slate-300 md:text-[1.55rem] md:leading-[2.65rem]">{slide.subtitle}</div> : null}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <Card className="border-white/10 bg-white/5 text-white">
              <CardContent className="p-8 md:p-10">
                <div className="mb-4 text-xl text-emerald-300">Төв санаа</div>
                <div className="text-[1.8rem] leading-[2.8rem] text-slate-100 md:text-[1.9rem]">Энэ хувилбарын зорилго нь “бүхнийг шинээр хөгжүүлнэ” гэсэн ойлголтыг “суурь платформ, дэд бүтэц, жишиг модуль дээр тулгуурлан шаталж өснө” гэсэн ойлголтоор солих юм.</div>
              </CardContent>
            </Card>

            <div className="grid content-start gap-3">
              {items.map((item) => (
                <Card key={item.title} className="border-white/10 bg-white/5 text-white">
                  <CardContent className="px-5 py-4">
                    <div className="mb-2 flex items-center gap-2 text-lg text-cyan-300"><item.icon className="h-5 w-5" /> {item.title}</div>
                    <div className="text-[1.65rem] font-semibold leading-snug md:text-[1.78rem]">{item.text}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Final({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  return <Shell slide={slide} index={index} total={total} exportMode={exportMode}><div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]"><Card className="border-white/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 text-white"><CardContent className="p-10"><div className="mb-4 text-lg uppercase tracking-[0.25em] text-cyan-300">Гол дүгнэлт</div><div className="text-5xl font-bold leading-tight md:text-7xl">Суурь платформ дээр орон нутаг өөрөө өсөж чадна</div></CardContent></Card><div className="grid gap-4"><Card className="border-white/10 bg-white/5 text-white"><CardContent className="p-6 text-2xl leading-10">Төр нь талбар бүтээгч байна</CardContent></Card><Card className="border-white/10 bg-white/5 text-white"><CardContent className="p-6 text-2xl leading-10">Иргэд, сургууль, бизнесүүд сайжруулагч байна</CardContent></Card><Card className="border-white/10 bg-white/5 text-white"><CardContent className="p-6 text-2xl leading-10">Шинэ үйлчилгээ, шинэ зах зээл шаталж үүснэ</CardContent></Card></div></div></Shell>;
}

function Register({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  return <Shell slide={slide} index={index} total={total} exportMode={exportMode}><div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"><Card className="border-white/10 bg-white/5 text-white"><CardContent className="p-8 md:p-10"><div className="mb-5 flex items-center gap-4"><Image src={interactiveLogo} alt="Interactive logo" className="h-8 w-auto object-contain md:h-10" priority /><div className="h-px flex-1 bg-white/10" /></div><div className="mb-5 inline-flex rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2 text-base text-amber-200">Бүртгэлийн анхааруулга</div>{slide.notice ? <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-2xl leading-10 text-cyan-50 md:text-[1.55rem] md:leading-[2.8rem]">{slide.notice}</div> : null}{slide.steps ? <div className="mt-6 space-y-4">{slide.steps.map((step) => <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-xl leading-9 text-slate-100 md:text-[1.35rem] md:leading-10">{step}</div>)}</div> : null}{slide.link ? <div className="mt-6"><div className="mb-2 text-lg text-slate-400">Бүртгэлийн холбоос</div><a href={slide.link} target="_blank" rel="noreferrer" className="break-all text-xl text-cyan-300 underline decoration-cyan-300/40 underline-offset-4">{slide.link}</a></div> : null}</CardContent></Card><Card className="border-white/10 bg-gradient-to-br from-white/10 to-white/5 text-white"><CardContent className="flex h-full flex-col items-center justify-center p-8 md:p-10"><div className="mb-4 text-center text-2xl font-semibold text-slate-100 md:text-3xl">QR код уншуулаад бүртгүүлнэ үү</div><div className="rounded-[2rem] border border-white/10 bg-white p-5 shadow-2xl shadow-black/20"><Image src={trainingRegisterQr} alt="Training registration QR code" className="h-auto w-[260px] md:w-[320px]" priority /></div></CardContent></Card></div></Shell>;
}

function Generic({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  const compactTimeline = slide.id === "why-now" || slide.id === "path" || slide.id === "ekhovd" || slide.id === "roadmap";
  const emphasizeTimeline = slide.id === "path" || slide.id === "roadmap";
  return <Shell slide={slide} index={index} total={total} exportMode={exportMode}><div className="space-y-5">{slide.bullets ? <div className="grid gap-5 lg:grid-cols-2"><BulletList items={slide.bullets} />{slide.timeline ? <Timeline items={slide.timeline} emphasize={emphasizeTimeline} compact={compactTimeline} /> : null}</div> : null}{slide.panels ? <Panels items={slide.panels} /> : null}{slide.images ? <ImageCards items={slide.images} /> : null}{slide.stats ? <Stats items={slide.stats} /> : null}{slide.timeline && !slide.bullets ? <Timeline items={slide.timeline} emphasize={emphasizeTimeline} compact={compactTimeline} /> : null}{slide.callout ? <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-6 text-2xl leading-10 text-cyan-50 md:text-[1.55rem] md:leading-[2.8rem]">{slide.callout}</div> : null}</div></Shell>;
}

function renderSlide(slide: Slide, index: number, total: number, exportMode = false) {
  if (slide.theme === "hero") return <Hero slide={slide} index={index} total={total} exportMode={exportMode} />;
  if (slide.theme === "final") return <Final slide={slide} index={index} total={total} exportMode={exportMode} />;
  if (slide.theme === "register") return <Register slide={slide} index={index} total={total} exportMode={exportMode} />;
  return <Generic slide={slide} index={index} total={total} exportMode={exportMode} />;
}

export function RevisedPresentationDeck({ initialExportMode = false }: { initialExportMode?: boolean }) {
  const [current, setCurrent] = useState(() => {
    if (typeof window === "undefined") return 0;
    const slideParam = new URLSearchParams(window.location.search).get("slide");
    const parsedSlide = slideParam ? Number.parseInt(slideParam, 10) : NaN;
    return Number.isNaN(parsedSlide) ? 0 : Math.min(Math.max(parsedSlide - 1, 0), slides.length - 1);
  });
  const [hideChrome] = useState(() => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("capture") === "1");
  const total = slides.length;
  const progress = useMemo(() => ((current + 1) / total) * 100, [current, total]);

  useEffect(() => {
    if (initialExportMode) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown") setCurrent((value) => Math.min(value + 1, total - 1));
      if (event.key === "ArrowLeft" || event.key === "PageUp") setCurrent((value) => Math.max(value - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [initialExportMode, total]);

  if (initialExportMode) return <div className="export-deck bg-slate-950 print:bg-slate-950">{slides.map((slide, index) => <section key={slide.id} className="export-slide">{renderSlide(slide, index, total, true)}</section>)}</div>;

  const slide = slides[current];

  return <div className="relative min-h-screen overflow-hidden bg-slate-950">{!hideChrome ? <div className="fixed left-0 right-0 top-0 z-40 px-4 pt-4 md:px-6"><div className="mx-auto max-w-7xl rounded-full border border-white/10 bg-slate-900/80 p-2 backdrop-blur"><div className="flex items-center gap-3 px-2"><Image src={interactiveLogo} alt="Interactive logo" className="hidden h-5 w-auto object-contain md:block" priority /><div className="hidden items-center gap-2 text-base text-slate-300 md:flex"><Clock3 className="h-4 w-4" /><span>Цахим аймгийн иргэн хөгжүүлэгч</span></div><div className="flex-1"><Progress value={progress} className="h-2 bg-white/10" /></div><div className="text-base text-slate-300">{current + 1} / {total}</div></div></div></div> : null}<AnimatePresence mode="wait"><motion.div key={slide.id} {...fadeUp} className="relative">{renderSlide(slide, current, total)}</motion.div></AnimatePresence>{!hideChrome ? <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 backdrop-blur"><Button variant="ghost" className="rounded-full text-white hover:bg-white/10 hover:text-white" onClick={() => setCurrent((value) => Math.max(value - 1, 0))} disabled={current === 0}><ChevronLeft className="h-5 w-5" /></Button><div className="max-w-[48vw] truncate px-2 text-base text-slate-200 md:max-w-none">{slide.title}</div><Button variant="ghost" className="rounded-full text-white hover:bg-white/10 hover:text-white" onClick={() => setCurrent((value) => Math.min(value + 1, total - 1))} disabled={current === total - 1}><ChevronRight className="h-5 w-5" /></Button></div> : null}</div>;
}

export default function RevisedPresentationPage() {
  return <RevisedPresentationDeck />;
}
