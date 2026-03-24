import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Users, Building2, GraduationCap, School, MapPinned, Lightbulb, Database, MessageCircle, Layers, Rocket, Landmark, Briefcase, HeartHandshake, CheckCircle2, Sparkles, Clock3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const slides = [
  {
    id: "cover",
    kicker: "Орон нутгийн дижитал хөгжил",
    title: "Иргэн хөгжүүлэгчийн загвараар\nЦахим аймаг бүтээх боломж",
    subtitle:
      "Дорноговь аймагт хэрэгжүүлж болох бодит загвар, сургалт, хөгжүүлэлт, оролцооны нэгдсэн танилцуулга",
    theme: "hero",
  },
  {
    id: "audience",
    title: "1. Энэ яриа хэнд зориулагдсан бэ",
    subtitle:
      "Энэхүү санаачилга нь нэг байгууллагын дотоод системийн тухай бус, аймгийн хэмжээнд хамтран ажиллах бүх оролцогчийг хамарсан хөгжлийн загвар юм.",
    bullets: [
      "Аймгийн Засаг даргын Тамгын газар",
      "Боловсролын байгууллагууд, багш нар",
      "Их, дээд сургуулийн оюутан залуус",
      "Орон нутгийн аж ахуйн нэгжүүд",
      "Энгийн иргэд",
    ],
    callout:
      "Гол асуулт: Орон нутаг өөрийн хэрэгцээнд тохирсон дижитал шийдлээ өөрөө бүтээж чадах уу? Иргэд зөвхөн хэрэглэгч биш, оролцогч болж чадах уу?",
    iconGrid: [
      { icon: Landmark, label: "Төр, захиргаа" },
      { icon: School, label: "Сургууль" },
      { icon: GraduationCap, label: "Оюутнууд" },
      { icon: Building2, label: "Бизнес" },
      { icon: Users, label: "Иргэд" },
    ],
  },
  {
    id: "problem",
    title: "2. Асуудлыг зөв ойлгох нь",
    subtitle:
      "Орон нутагт технологи дутагдаж байна гэж ярих нь элбэг. Гэвч бодит хүндрэл нь дан программ хангамжийн асуудал биш — мэдээлэл, ойлголт, оролцооны асуудал юм.",
    leftTitle: "Үндсэн хүндрэлүүд",
    left: [
      "Шийдвэр гаргах үйл явц төвлөрсөн",
      "Мэдээлэл иргэдэд ойлгомжтой хүрдэггүй",
      "Иргэдийн оролцоо хангалтгүй",
      "Системүүд гаднын нийлүүлэгчээс хэт хамааралтай",
    ],
    rightTitle: "Үр дагавар",
    right: [
      "Үл ойлголцол нэмэгдэнэ",
      "Эсэргүүцэл үүснэ",
      "Оролцоо сул байна",
      "Төсөл удааширч, гацна",
    ],
    footer:
      "Технологи байгаа эсэхээс илүүтэй, мэдээллийг хэн ойлгож, хэн ашиглаж, хэн оролцож байгаа вэ гэдэг нь гол асуудал юм.",
  },
  {
    id: "mining",
    title: "Уул уурхайн лицензийн жишээ юуг харуулж байна вэ",
    subtitle:
      "Хайгуулын зөвшөөрөл хууль, журмын дагуу олгогдсон байж болно. Гэвч иргэд үйл явцыг ойлгохгүй бол хууль ёсны шийдвэр хүртэл нийгмийн эсэргүүцэлтэй тулгардаг.",
    threeCols: [
      {
        heading: "Албан ёсны түвшинд",
        items: ["Хуулийн дагуу", "Журмын дагуу", "Бичиг баримт бүрэн"],
      },
      {
        heading: "Иргэдийн бодит нөхцөл",
        items: ["Мэдээлэл дутуу", "Ямар шийдвэр гарсныг ойлгохгүй", "Санал илэрхийлэх сувгийн хомсдол"],
      },
      {
        heading: "Хэрэв системтэй бол",
        items: ["Мэдээллийг шууд харна", "Санал өгнө", "Явцад оролцоно"],
      },
    ],
    callout:
      "Ил тод байдал + оролцоо = үл ойлголцол багасна, төслүүд илүү тогтвортой хэрэгжинэ.",
  },
  {
    id: "citizen-impact",
    title: "3. Иргэд оролцвол юу өөрчлөгдөх вэ",
    subtitle:
      "Энэ загвар нь зөвхөн төрийн үйлчилгээний тухай биш. Өдөр тутмын амьдрал, бизнес, орон нутгийн мэдээллийн орчин бүхэлдээ шинэ түвшинд гарна.",
    cards: [
      { title: "Шинэ бүтээгдэхүүн", text: "Бүтээгч өөрөө бүртгүүлж, танилцуулж, хэрэглэгчийн санал авч чадна.", icon: Sparkles },
      { title: "Жижиг бизнес", text: "Үйлчилгээ, бүтээгдэхүүнээ орон нутагтаа илүү ойроос хүргэж, шууд сайжруулалт хийнэ.", icon: Briefcase },
      { title: "Аялал жуулчлал", text: "Орон нутгийн маршрутууд, үйлчилгээ, онцлог мэдээллүүд нэг дор төвлөрнө.", icon: MapPinned },
      { title: "Мал аж ахуй", text: "Малчин өөрийн аж ахуйн мэдээллээ бүртгэж, харагдах байдал, хүртээмжээ нэмэгдүүлнэ.", icon: Database },
    ],
    callout: "Иргэн зөвхөн үйлчилгээ авагч биш. Иргэн оролцогч, бүтээгч, сайжруулагч болж хувирна.",
  },
  {
    id: "citizen-dev",
    title: "4. Иргэн хөгжүүлэгч гэж юу вэ",
    subtitle:
      "Иргэн хөгжүүлэгч гэдэг нь заавал мэргэжлийн программист байхыг шаарддаггүй. Харин өөрийн ажил, салбар, орон нутгийн хэрэгцээг ойлгож, хялбар хөгжүүлэлтийн платформоор систем бүтээж чаддаг хүнийг хэлнэ.",
    bullets: [
      "Мэргэжлийн программист байх албагүй",
      "Бизнес, үйлчилгээний асуудлыг ойлгодог",
      "Хялбар хөгжүүлэлтийн платформ ашигладаг",
      "Системийг хэрэглэгчийн өнцгөөс төсөөлж чаддаг",
    ],
    timeline: [
      { time: "2–4 долоо хоног", text: "Анхны энгийн систем хийж сурна" },
      { time: "2–3 сар", text: "Бие даан ажиллах суурь чадвартай болно" },
      { time: "1 жил", text: "Тогтвортой хөгжүүлэгчийн түвшинд хүрнэ" },
      { time: "1–2 жил", text: "Мэргэжлийн түвшний чадвар бий болно" },
    ],
    callout: "Хүн бүр шууд мэргэжилтэн болохгүй. Гэхдээ хүн бүр эхэлж чадна.",
  },
  {
    id: "experience",
    title: "5. Бидний бодит туршлага",
    subtitle:
      "Энэ бол зөвхөн онолын санаа биш. Бид дотооддоо болон хэрэглэгч байгууллагуудтай хамтран бодитой хэрэгжүүлсэн туршлагатай.",
    twoPanels: [
      {
        heading: "Дотоод туршлага",
        items: [
          "Инженер бус ажилтнуудыг сургаж хөгжүүлэгч болгосон",
          "Байгууллагын системийг дотооддоо хөгжүүлсэн",
          "Өөрчлөлт, сайжруулалтыг өөрсдөө хийх чадвартай болсон",
        ],
      },
      {
        heading: "Хэрэглэгч байгууллагын туршлага",
        items: [
          "Иргэн хөгжүүлэгч багууд үүссэн",
          "Өдөр тутмын сайжруулалтыг өөрсдөө хийдэг болсон",
          "Хөгжүүлэлтийн хурд, дотоод оролцоо мэдэгдэхүйц өссөн",
        ],
      },
    ],
    callout: "Хүмүүсийг зөвхөн системийн хэрэглэгч хэвээр үлдээх биш, өөрчлөлт хийдэг баг болгон өсгөх боломж бий.",
  },
  {
    id: "khovd",
    title: "6. Ховд аймгийн бодит туршлага",
    subtitle:
      "Орон нутаг өөрөө хөгжиж чадна гэдгийг бид бодитоор харуулсан хамгийн хүчтэй жишээний нэг нь Ховд аймаг юм.",
    timeline: [
      { time: "Алхам 1", text: "17 сумын сургуулийн мэдээллийн технологийн багш нарыг Улаанбаатарт урьж, 20 цагийн сургалт зохион байгуулсан" },
      { time: "Онцлог", text: "Оролцогчдын дунд 3 бага ангийн багш байсан бөгөөд технологийн гүн суурь мэдлэггүй хүмүүс ч байсан" },
      { time: "Алхам 2", text: "Манай багийн 3 хүн чиглүүлж, багш нартай хамтран хөгжүүлэлт хийсэн" },
      { time: "Алхам 3", text: "14 хоногийн дотор аймгийн цахим системийн үндсэн орчин бий болсон" },
    ],
    callout: "Туршлагаас харахад: мэргэжлийн инженер олон байх албагүй, зөв аргачлалтай баг байхад орон нутаг өөрөө бүтээж чадна.",
    footer: "Жишээ систем: e-aimag.veritech.mn",
  },
  {
    id: "numbers",
    title: "7. Тоон үр дүн",
    subtitle:
      "Энэ ажлын үр дүнг зөвхөн сэтгэгдлээр биш, бодит тоон үзүүлэлтээр харж болно.",
    stats: [
      { value: "60+", label: "тусдаа системийн хэсэг" },
      { value: "150 орчим", label: "идэвхтэй хөгжүүлэгч" },
      { value: "14 хоног", label: "анхны бодит үр дүн гарсан хугацаа" },
    ],
    callout: "Эдгээр тоо нь нэг зүйлийг нотолж байна: орон нутаг өөрөө хөгжих боломжтой, зөвхөн эхлүүлэх бүтэц хэрэгтэй.",
  },
  {
    id: "e-aimag",
    title: "8. Цахим аймаг гэж юу вэ",
    subtitle:
      "Цахим аймаг гэдэг нь ганц програм биш. Олон төрлийн мэдээлэл, үйлчилгээ, оролцоог нэг дор зангидах нэгдсэн орчин юм.",
    tags: [
      "Сум, багийн мэдээлэл",
      "Бизнесийн байгууллагууд",
      "Төрийн үйлчилгээ",
      "Аялал жуулчлал",
      "Малын бүртгэл",
      "Ажлын зар",
      "Бүтээгдэхүүний танилцуулга",
      "Боловсрол",
      "Эрүүл мэнд",
      "Уул уурхайн мэдээлэл",
      "Онцгой байдал",
      "Хөдөө аж ахуй",
    ],
    footer:
      "Эдгээр хэсгүүд нь тус тусдаа бүтэцтэй байж болно. Хамгийн чухал нь — хэрэгцээ гарвал нэмж, өөрчилж, өргөжүүлж болдог уян хатан бүтэцтэй байх ёстой.",
  },
  {
    id: "dornogovi-start",
    title: "9. Дорноговьд хэрэгжүүлэх эхний алхмууд",
    subtitle:
      "Эхний ээлжинд бүх зүйлийг зэрэг эхлүүлэхээс илүү, хэрэгцээ өндөр, нөлөө тодорхой гурван чиглэл дээр төвлөрөх нь зөв.",
    threeCols: [
      {
        heading: "1. Бизнесийн бүртгэл, танилцуулга",
        items: ["Орон нутгийн бизнесүүд бүртгүүлнэ", "Бүтээгдэхүүн, үйлчилгээгээ танилцуулна", "Хэрэглэгчийн санал авч сайжруулна"],
      },
      {
        heading: "2. Төрийн үйлчилгээний мэдээлэл",
        items: ["Мэдээлэл нэг дор төвлөрнө", "Иргэдэд ойлгомжтой хэлбэрээр хүрнэ", "Хандах, ашиглахад хялбар болно"],
      },
      {
        heading: "3. Иргэдийн санал, оролцоо",
        items: ["Санал өгөх", "Асуудал мэдээлэх", "Шийдвэрийн явцад оролцох"],
      },
    ],
    callout: "Эдгээр гурван чиглэл нь иргэд, бизнес, төр гурвыг нэг дор холбох эхний бодит суурь болж чадна.",
  },
  {
    id: "roadmap",
    title: "10. Хэрхэн эхлэх вэ",
    subtitle:
      "Энэ ажлыг нэг дор томоор эхлүүлэх шаардлагагүй. Тодорхой хугацаатай, бодит алхамтайгаар эхлүүлэхэд хангалттай.",
    timeline: [
      { time: "1-р сар", text: "Аймагтай хамтын ажиллагааг эхлүүлж, 20 орчим идэвхтэй оролцогчийг сонгоно" },
      { time: "2-р сар", text: "Сургалт зохион байгуулж, эхний системүүдийн загварчлал, хөгжүүлэлтийг эхлүүлнэ" },
      { time: "3-р сар", text: "2–3 бодит системийг хөгжүүлж, туршилтын хэрэглээнд оруулна" },
      { time: "6 сар", text: "Сайжруулалт хийж, бүрэн ашиглалтад оруулах түвшинд хүргэнэ" },
    ],
    callout: "Хугацаа урт биш. Харин бодит оролцогчид, тодорхой чиглэл, тогтмол дэмжлэг чухал.",
  },
  {
    id: "hurdan",
    title: "11. ХУРДАН төвтэй хамтрах боломж",
    subtitle:
      "ХУРДАН төв нь иргэдэд ойр, өдөр тутмын асуудалтай хамгийн шууд холбогддог цэгүүдийн нэг. Иймээс зөвхөн үйлчилгээний цэг биш, оролцооны эхлэл цэг байж болно.",
    twoPanels: [
      {
        heading: "Гүйцэтгэх үүрэг",
        items: [
          "Иргэдийн асуудлыг цуглуулах",
          "Дижитал ойлголтын анхны чиглүүлэг өгөх",
          "Сургалтын эхлэл цэг болох",
          "Туршилтын системийг иргэдэд танилцуулах",
        ],
      },
      {
        heading: "Ажиллах урсгал",
        items: [
          "Иргэн асуудлаа мэдэгдэнэ",
          "Иргэн хөгжүүлэгч шийдлийн загвар гаргана",
          "Аймаг үнэлж, баталж, хэрэгжүүлнэ",
        ],
      },
    ],
    callout: "Ингэснээр үйлчилгээ үзүүлэх цэг нь асуудал илрүүлэх, шийдэл төрүүлэх, хэрэгжилт холбох зангилаа болж чадна.",
  },
  {
    id: "conclusion",
    title: "12. Дүгнэлт",
    subtitle:
      "Энэ санаачилга нь зөвхөн нэг системийн төсөл биш. Энэ нь сургалт, хүний нөөц, хөгжүүлэлт, орон нутгийн эдийн засаг, оролцооны соёлыг зэрэг хөдөлгөх урт хугацааны хөрөнгө оруулалт юм.",
    bullets: [
      "Сургалтын шинэ орчин бий болно",
      "Системийг дотооддоо хөгжүүлэх суурь тавигдана",
      "Орон нутгийн хүний нөөцийн чадвар өснө",
      "Эдийн засгийн оролцоо, мэдээллийн урсгал сайжирна",
    ],
    callout: "Хамгийн чухал нь: Иргэд чадна. Орон нутагт боломж байна. Туршлага аль хэдийн бий.",
  },
  {
    id: "final",
    title: "Эцсийн санаа",
    subtitle:
      "Иргэн зөвхөн хэрэглэгч биш — өөрөө бүтээгч болж чадна. Аймаг зөвхөн хэрэглэгч биш — өөрөө хөгжиж чадна.",
    theme: "final",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
  transition: { duration: 0.4 },
};

function SlideShell({ children, kicker, title, subtitle, index, total }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 md:px-10 md:py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="space-y-2">
            {kicker ? (
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs tracking-[0.25em] text-slate-300 uppercase">
                {kicker}
              </div>
            ) : null}
            <div className="max-w-4xl text-3xl font-bold leading-tight md:text-5xl whitespace-pre-line">
              {title}
            </div>
            {subtitle ? (
              <div className="max-w-4xl text-base leading-7 text-slate-300 md:text-lg">
                {subtitle}
              </div>
            ) : null}
          </div>
          <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right md:block">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Слайд</div>
            <div className="text-2xl font-semibold">{index + 1}<span className="text-slate-500">/{total}</span></div>
          </div>
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}

function HeroSlide({ slide, index, total }) {
  return (
    <SlideShell kicker={slide.kicker} title={slide.title} subtitle={slide.subtitle} index={index} total={total}>
      <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-white/10 bg-white/5 text-white shadow-2xl shadow-black/20 backdrop-blur">
          <CardContent className="flex h-full flex-col justify-between p-8 md:p-10">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                <Lightbulb className="h-4 w-4" /> Бодит туршлага дээр суурилсан санаачилга
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
                Энэхүү танилцуулга нь орон нутгийн хөгжлийг зөвхөн программ хангамжийн нийлүүлэлт гэж харах биш,
                хүний оролцоо, суралцах чадвар, дотоод хөгжүүлэлтийн шинэ тогтолцоо гэж харах санал юм.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Оролцоо", "Иргэд зөвхөн хэрэглэгч биш"],
                ["Чадвар", "Орон нутаг өөрөө хөгжүүлж чадна"],
                ["Тогтолцоо", "Сургалт + платформ + бодит хэрэглээ"],
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <div className="text-sm text-slate-400">{a}</div>
                  <div className="mt-1 text-lg font-semibold">{b}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="grid gap-5">
          <Card className="border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 text-white">
            <CardContent className="p-6">
              <div className="mb-2 flex items-center gap-2 text-cyan-300"><Users className="h-4 w-4" /> Гол мессеж</div>
              <div className="text-2xl font-semibold leading-snug">Иргэн өөрөө бүтээгч болж чадна</div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-gradient-to-br from-violet-400/10 to-fuchsia-500/10 text-white">
            <CardContent className="p-6">
              <div className="mb-2 flex items-center gap-2 text-violet-300"><Layers className="h-4 w-4" /> Хандлага</div>
              <div className="text-2xl font-semibold leading-snug">Цахим аймаг = нэг систем биш, нэгдсэн орчин</div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-gradient-to-br from-amber-400/10 to-orange-500/10 text-white">
            <CardContent className="p-6">
              <div className="mb-2 flex items-center gap-2 text-amber-300"><Rocket className="h-4 w-4" /> Зорилго</div>
              <div className="text-2xl font-semibold leading-snug">Дорноговьд хэрэгжүүлж болох бодит эхлэл санал болгох</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SlideShell>
  );
}

function IconGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {items.map(({ icon: Icon, label }) => (
        <Card key={label} className="border-white/10 bg-white/5 text-white">
          <CardContent className="flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="rounded-2xl bg-white/10 p-4"><Icon className="h-7 w-7" /></div>
            <div className="text-base font-medium">{label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-base leading-7 text-slate-100">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function Timeline({ items }) {
  return (
    <div className="relative space-y-4 pl-6">
      <div className="absolute left-[11px] top-0 bottom-0 w-px bg-white/10" />
      {items.map((item, idx) => (
        <div key={idx} className="relative rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="absolute -left-6 top-5 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_0_6px_rgba(255,255,255,0.04)]" />
          <div className="mb-1 text-sm font-semibold uppercase tracking-wide text-cyan-300">{item.time}</div>
          <div className="text-base leading-7 text-slate-100">{item.text}</div>
        </div>
      ))}
    </div>
  );
}

function Callout({ children }) {
  return (
    <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-lg leading-8 text-cyan-50">
      {children}
    </div>
  );
}

function GenericSlide({ slide, index, total }) {
  return (
    <SlideShell title={slide.title} subtitle={slide.subtitle} index={index} total={total}>
      <div className="space-y-6">
        {slide.iconGrid ? <IconGrid items={slide.iconGrid} /> : null}

        {slide.bullets ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
            <BulletList items={slide.bullets} />
            {slide.timeline ? <Timeline items={slide.timeline} /> : <Callout>{slide.callout}</Callout>}
          </div>
        ) : null}

        {slide.left && slide.right ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-white/10 bg-white/5 text-white">
              <CardContent className="p-6">
                <div className="mb-4 text-xl font-semibold">{slide.leftTitle}</div>
                <BulletList items={slide.left} />
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-white/5 text-white">
              <CardContent className="p-6">
                <div className="mb-4 text-xl font-semibold">{slide.rightTitle}</div>
                <BulletList items={slide.right} />
              </CardContent>
            </Card>
          </div>
        ) : null}

        {slide.cards ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {slide.cards.map((card) => {
              const Icon = card.icon || HeartHandshake;
              return (
                <Card key={card.title} className="border-white/10 bg-white/5 text-white">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex rounded-2xl bg-white/10 p-3"><Icon className="h-6 w-6" /></div>
                    <div className="mb-2 text-xl font-semibold">{card.title}</div>
                    <div className="text-base leading-7 text-slate-300">{card.text}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : null}

        {slide.threeCols ? (
          <div className="grid gap-5 lg:grid-cols-3">
            {slide.threeCols.map((col) => (
              <Card key={col.heading} className="border-white/10 bg-white/5 text-white">
                <CardContent className="p-6">
                  <div className="mb-4 text-xl font-semibold leading-snug">{col.heading}</div>
                  <BulletList items={col.items} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {slide.twoPanels ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {slide.twoPanels.map((panel) => (
              <Card key={panel.heading} className="border-white/10 bg-white/5 text-white">
                <CardContent className="p-6">
                  <div className="mb-4 text-xl font-semibold">{panel.heading}</div>
                  <BulletList items={panel.items} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {slide.timeline && !slide.bullets ? <Timeline items={slide.timeline} /> : null}

        {slide.stats ? (
          <div className="grid gap-5 md:grid-cols-3">
            {slide.stats.map((stat) => (
              <Card key={stat.label} className="border-white/10 bg-gradient-to-br from-white/10 to-white/5 text-white">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold md:text-5xl">{stat.value}</div>
                  <div className="mt-3 text-base text-slate-300">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {slide.tags ? (
          <div className="flex flex-wrap gap-3">
            {slide.tags.map((tag) => (
              <div key={tag} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 md:text-base">
                {tag}
              </div>
            ))}
          </div>
        ) : null}

        {slide.callout ? <Callout>{slide.callout}</Callout> : null}
        {slide.footer ? <div className="text-base text-slate-400">{slide.footer}</div> : null}
      </div>
    </SlideShell>
  );
}

function FinalSlide({ slide, index, total }) {
  return (
    <SlideShell title={slide.title} subtitle={slide.subtitle} index={index} total={total}>
      <div className="grid h-full gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-white/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 text-white">
          <CardContent className="flex h-full flex-col justify-center p-10 md:p-14">
            <div className="mb-4 text-sm uppercase tracking-[0.25em] text-cyan-300">Гол мессеж</div>
            <div className="text-3xl font-bold leading-tight md:text-6xl">
              Иргэн өөрөө бүтээгч болж чадна
            </div>
            <div className="mt-6 text-xl leading-9 text-slate-200 md:text-2xl">
              Аймаг зөвхөн систем худалдан авч хэрэглэдэг нэгж биш. Өөрийн хүмүүсээрээ, өөрийн хэрэгцээгээрээ,
              өөрийн оролцоон дээр тулгуурлан хөгждөг бүтэц болж чадна.
            </div>
          </CardContent>
        </Card>
        <div className="grid gap-5">
          {[
            "Сургалт нь зөвхөн мэдлэг олгох биш, бодит систем бүтээх эхлэл байна",
            "Оролцоо нь зөвхөн санал асуулга биш, шийдэл боловсруулах чадвар руу шилжинэ",
            "Технологи нь гаднаас ирэх бүтээгдэхүүн биш, дотоод хөгжлийн хэрэгсэл болно",
          ].map((item) => (
            <Card key={item} className="border-white/10 bg-white/5 text-white">
              <CardContent className="p-6 text-lg leading-8">{item}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

export default function PresentationPage() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;
  const progress = useMemo(() => ((current + 1) / total) * 100, [current, total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        setCurrent((c) => Math.min(c + 1, total - 1));
      }
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        setCurrent((c) => Math.max(c - 1, 0));
      }
      if (e.key === "Home") setCurrent(0);
      if (e.key === "End") setCurrent(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const slide = slides[current];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="fixed left-0 right-0 top-0 z-40 px-4 pt-4 md:px-6">
        <div className="mx-auto max-w-7xl rounded-full border border-white/10 bg-slate-900/80 p-2 backdrop-blur">
          <div className="flex items-center gap-3 px-2">
            <div className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
              <Clock3 className="h-4 w-4" />
              <span>Slide-like React presentation</span>
            </div>
            <div className="flex-1"><Progress value={progress} className="h-2 bg-white/10" /></div>
            <div className="text-sm text-slate-300">{current + 1} / {total}</div>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={slide.id} {...fadeUp}>
          {slide.theme === "hero" ? (
            <HeroSlide slide={slide} index={current} total={total} />
          ) : slide.theme === "final" ? (
            <FinalSlide slide={slide} index={current} total={total} />
          ) : (
            <GenericSlide slide={slide} index={current} total={total} />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 backdrop-blur">
        <Button
          variant="ghost"
          className="rounded-full text-white hover:bg-white/10 hover:text-white"
          onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
          disabled={current === 0}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div className="max-w-[48vw] truncate px-2 text-sm text-slate-200 md:max-w-none">{slide.title}</div>
        <Button
          variant="ghost"
          className="rounded-full text-white hover:bg-white/10 hover:text-white"
          onClick={() => setCurrent((c) => Math.min(c + 1, total - 1))}
          disabled={current === total - 1}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
