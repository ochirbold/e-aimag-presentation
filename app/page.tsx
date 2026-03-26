"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image, { StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Users, Building2, GraduationCap, School, MapPinned, Lightbulb, Database, Layers, Rocket, Landmark, Briefcase, HeartHandshake, CheckCircle2, Sparkles, Clock3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import homeScreenshot from "@/app/images/screencapture-e-aimag-veritech-mn-2026-03-24-16_48_40.png";
import companyScreenshot from "@/app/images/screencapture-e-aimag-veritech-mn-company-2026-03-24-16_50_32.png";
import jobsScreenshot from "@/app/images/screencapture-e-aimag-veritech-mn-ejobs-2026-03-24-16_50_57.png";
import historyScreenshot from "@/app/images/screencapture-e-aimag-veritech-mn-history2-2026-03-24-16_49_14.png";
import informationScreenshot from "@/app/images/screencapture-e-aimag-veritech-mn-information-2026-03-24-16_50_08.png";
import dashboardScreenshot from "@/app/images/screencapture-e-aimag-veritech-mn-minister-2026-03-24-16_49_40.png";
import openDataScreenshot from "@/app/images/нээлттэй өгөгдөл.png";
import clearContentScreenshot from "@/app/images/Ойлгомжтой контент.jpg";
import students1Image from "@/app/images/Students1.png";
import students2Image from "@/app/images/Students2.png";
import teachersImage from "@/app/images/Teachers.jpg";
import interactiveLogo from "@/app/images/interactive logo.png";
import trainingRegisterQr from "@/app/images/training-register-qr.png";

type ScreenshotItem = {
  src: StaticImageData;
  title: string;
  description: string;
  objectPosition?: string;
  fit?: "cover" | "contain";
};

type Slide = {
  id: string;
  title: string;
  subtitle?: string;
  kicker?: string;
  theme?: "hero" | "final" | "register";
  bullets?: string[];
  callout?: string;
  iconGrid?: Array<{ icon: React.ComponentType<{ className?: string }>; label: string }>;
  leftTitle?: string;
  left?: string[];
  rightTitle?: string;
  right?: string[];
  footer?: string;
  threeCols?: Array<{ heading: string; items: string[] }>;
  cards?: Array<{ title: string; text: string; icon?: React.ComponentType<{ className?: string }> }>;
  timeline?: Array<{ time: string; text: string }>;
  twoPanels?: Array<{ heading: string; items: string[] }>;
  stats?: Array<{ value: string; label: string }>;
  tags?: string[];
  screenshots?: ScreenshotItem[];
  screenshotLayout?: "single" | "duo" | "trio";
  compactScreenshots?: boolean;
  link?: string;
  notice?: string;
  steps?: string[];
};

const slides: Slide[] = [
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
    screenshots: [
      {
        src: openDataScreenshot,
        title: "Нээлттэй өгөгдөл",
        description: "Мэдээллийг бүтэцтэй, ангилалтай хүргэвэл иргэн өөрөө ойлгож ашиглах боломжтой болно.",
        objectPosition: "center",
      },
      {
        src: clearContentScreenshot,
        title: "Ойлгомжтой контент",
        description: "Түүх, тайлбар, орон нутгийн агуулгыг визуал хэлбэрээр өгөх нь оролцоог өсгөнө.",
        objectPosition: "center",
      },
    ],
    screenshotLayout: "duo",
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
    stats: [
      { value: "60+", label: "тусдаа системийн хэсэг" },
      { value: "150 орчим", label: "идэвхтэй хөгжүүлэгч" },
      { value: "14 хоног", label: "Анхан шатны хөгжүүлэгч болох дундаж хугацаа" },
    ],
    callout: "Хүмүүсийг зөвхөн системийн хэрэглэгч хэвээр үлдээх биш, өөрчлөлт хийдэг баг болгон өсгөх боломж бий.",
  },
  {
    id: "academy-teachers",
    title: "6. Багш, сургагчдаар орон нутагт чадвар суулгах нь",
    subtitle:
      "Citizen developer экосистемийг орон нутагт тогтвортой суулгах хамгийн хүчтэй арга нь багш, сургагч нарыг чадавхжуулах юм. Нэг удаагийн сургалтаас илүү, дараагийн олон оролцогчийг бэлтгэх үржүүлэгч бүтэц энд үүсдэг.",
    screenshots: [
      {
        src: teachersImage,
        title: "Багш, сургагчдын чадавхжуулалт",
        description: "Алслагдсан орон нутгийн багш, чиглүүлэгчидтэй ажилласнаар сургалт тасралтгүй үргэлжлэх локал суурь бий болдог.",
        fit: "contain",
        objectPosition: "center",
      },
      {
        src: students1Image,
        title: "ЕБС ба эрт үеийн оролцоо",
        description: "Сурагчийн түвшнээс эхэлсэн оролцоо нь citizen developer чиглэлийн сонирхлыг эрт бий болгодог.",
        fit: "contain",
        objectPosition: "center",
      },
      {
        src: students2Image,
        title: "Оюутныг хөгжүүлэгч болгох урсгал",
        description: "Сургалт, хакатон, бодит төслийн орчин нь суралцагчдыг ажлын зах зээлтэй шууд холбодог.",
        fit: "contain",
        objectPosition: "center",
      },
    ],
    screenshotLayout: "trio",
    twoPanels: [
      {
        heading: "Сургалтын агуулга",
        items: [
          "Програмчлалын суурь ойлголт",
          "Өгөгдөл, хүснэгт, бүтэц ойлгох",
          "Процесс, урсгал загварчлах",
          "Low-code платформ дээр систем хөгжүүлэх",
        ],
      },
      {
        heading: "Бодит үр дүн",
        items: [
          "Эрдэнэбүрэн суманд багш, сурагчид хамтдаа систем хөгжүүлсэн",
          "Ховдын 17 сумын багш нар аймгийн түвшний шийдэлд оролцсон",
          "14 хоногийн дотор E-Khovd-ийн үндсэн орчин хамтран бүрдсэн",
          "Орон нутагт гаднаас хамаарал багатай хөгжүүлэлтийн чадвар суусан",
        ],
      },
    ],
    callout: "Нэг багш олон хүнийг дараагийн шатанд хүргэдэг. 17 багш = 300+ ирээдүйн хөгжүүлэгч бэлтгэх суурь.",
  },
  {
    id: "academy-students",
    title: "7. Оюутныг суралцагчаас бодит хөгжүүлэгч болгох нь",
    subtitle:
      "Их, дээд сургуулийн оюутнуудыг low-code хөгжүүлэлт, дадлага, хакатон, бодит төслөөр холбосноор 'сурч байгаа хүн' биш, ажил хийж чаддаг хөгжүүлэгчийн урсгал бүрддэг.",
    twoPanels: [
      {
        heading: "Хөтөлбөр ба хамтын ажиллагаа",
        items: [
          "МУИС, ШУТИС, ХААИС, СЭЗИС, ХУИС, Хүрээ Тулга зэрэг сургуулиудтай хамтарсан",
          "Low-code хөгжүүлэлт, өгөгдөл, тайлан, процесс дээр суурилсан сургалт",
          "Дадлага, дипломын ажлыг бодит бүтээгдэхүүн болгох хэлбэрээр явуулсан",
        ],
      },
      {
        heading: "Үр дүн ба кейсүүд",
        items: [
          "Оюутнууд байгууллагын бүртгэл, дашбоард, урсгалын шийдэл дээр ажилласан",
          "Дархан ТС дээр low-code хакатон тогтмол зохион байгуулсан",
          "СЭЗИС-ийн кейсээр 70+ хувь нь Veritech хөгжүүлэгч эсвэл ажлын байранд холбогдсон",
        ],
      },
    ],
    callout: "Сургалт -> дадлага -> бодит төсөл -> ажлын байр гэсэн тасралтгүй шугам citizen developer экосистемийг илүү тогтвортой болгодог.",
  },
  {
    id: "khovd",
    title: "8. Ховд аймгийн бодит туршлага",
    subtitle:
      "Орон нутаг өөрөө хөгжиж чадна гэдгийг бид бодитоор харуулсан хамгийн хүчтэй жишээний нэг нь Ховд аймаг юм.",
    timeline: [
      { time: "Алхам 1", text: "17 сумын сургуулийн мэдээллийн технологийн багш нарыг Улаанбаатарт урьж, 20 цагийн сургалт зохион байгуулсан" },
      { time: "Онцлог", text: "Оролцогчдын дунд 3 бага ангийн багш байсан бөгөөд технологийн гүн суурь мэдлэггүй хүмүүс ч байсан" },
      { time: "Алхам 2", text: "Манай багийн 3 хүн чиглүүлж, багш нартай хамтран хөгжүүлэлт хийсэн" },
      { time: "Алхам 3", text: "14 хоногийн дотор аймгийн цахим системийн үндсэн орчин бий болсон" },
    ],
    screenshots: [
      {
        src: homeScreenshot,
        title: "Бодит ажилласан портал",
        description: "Нэгдсэн нүүр хуудас нь үйлчилгээ, агуулга, мэдээллийг нэг цэгт зангидаж байгааг харуулж байна.",
      },
    ],
    screenshotLayout: "single",
    callout: "Туршлагаас харахад: мэргэжлийн инженер олон байх албагүй, зөв аргачлалтай баг байхад орон нутаг өөрөө бүтээж чадна.",
    footer: "Жишээ систем: e-aimag.veritech.mn",
  },
  {
    id: "numbers",
    title: "9. Тоон үр дүн",
    subtitle:
      "Энэ ажлын үр дүнг зөвхөн сэтгэгдлээр биш, бодит тоон үзүүлэлтээр харж болно.",
    screenshots: [
      {
        src: companyScreenshot,
        title: "Байгууллагын сүлжээ",
        description: "Орон нутгийн бизнес, байгууллагууд нэг системд холбогдож байгааг харуулсан жишээ.",
      },
      {
        src: informationScreenshot,
        title: "Нээлттэй өгөгдөл",
        description: "Мэдээллийн ангилал, хандалт, нийтлэлийн бүтэц аль хэдийн бодитоор ажилласан.",
      },
      {
        src: jobsScreenshot,
        title: "Ажлын зар",
        description: "Хэрэгцээтэй сервисүүдийг орон нутагт шууд хүргэх боломж бүрдсэн.",
      },
    ],
    screenshotLayout: "trio",
    compactScreenshots: true,
    callout: "Эдгээр тоо нь нэг зүйлийг нотолж байна: орон нутаг өөрөө хөгжих боломжтой, зөвхөн эхлүүлэх бүтэц хэрэгтэй.",
  },
  {
    id: "e-aimag",
    title: "10. Цахим аймаг гэж юу вэ",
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
    screenshots: [
      {
        src: dashboardScreenshot,
        title: "Dashboard ба шийдвэр гаргалт",
        description: "Статистик, мэдээллийг удирдлагын түвшинд шууд ашиглах боломж бүрдэнэ.",
      },
      {
        src: historyScreenshot,
        title: "Түүхэн замнал",
        description: "Цахим аймаг нь зөвхөн үйлчилгээ биш, соёлын болон боловсролын контентыг агуулж чадна.",
      },
      {
        src: informationScreenshot,
        title: "Нээлттэй өгөгдөл",
        description: "Салбаруудын мэдээллийг ангилж нэгтгэснээр иргэн, байгууллага, төр гурав ижил эх сурвалжтай болно.",
      },
    ],
    screenshotLayout: "trio",
    footer:
      "Эдгээр хэсгүүд нь тус тусдаа бүтэцтэй байж болно. Хамгийн чухал нь — хэрэгцээ гарвал нэмж, өөрчилж, өргөжүүлж болдог уян хатан бүтэцтэй байх ёстой.",
  },
  {
    id: "dornogovi-start",
    title: "11. Дорноговьд хэрэгжүүлэх эхний алхмууд",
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
    title: "12. Хэрхэн эхлэх вэ",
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
    title: "13. ХУРДАН төвтэй хамтрах боломж",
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
    title: "14. Дүгнэлт",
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
  {
    id: "register",
    title: "Сургалтад Бүртгүүлэх",
    subtitle:
      "Interactive-ийн сургалтын бүртгэлийн хуудсаар дамжин танилцуулах сургалтад бүртгүүлэх боломжтой.",
    theme: "register",
    link: "https://developer.interactive.mn/trainingregister",
    notice: "Сургалт сонголт дотроос Танилцуулах сургалт : E-Аймаг гэсэн сонголтыг заавал сонгоно уу.",
    steps: [
      "QR кодыг уншуулж бүртгэлийн хуудсанд нэвтэрнэ",
      "Сургалт сонголтоос Танилцуулах сургалт : E-Аймаг-ийг сонгоно",
      "Өөрийн мэдээллээ бөглөөд бүртгэлээ илгээнэ",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
  transition: { duration: 0.4 },
};

function BackgroundDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_85%_18%,rgba(251,191,36,0.14),transparent_24%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.12),transparent_30%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute left-[8%] top-[18%] h-48 w-48 rounded-full border border-cyan-300/10 bg-cyan-300/5 blur-2xl" />
      <div className="absolute bottom-[16%] right-[10%] h-64 w-64 rounded-full border border-amber-300/10 bg-amber-200/5 blur-3xl" />
    </div>
  );
}

function SlideShell({
  children,
  kicker,
  title,
  subtitle,
  index,
  total,
  exportMode = false,
}: {
  children: React.ReactNode;
  kicker?: string;
  title: string;
  subtitle?: string;
  index: number;
  total: number;
  exportMode?: boolean;
}) {
  return (
    <div
      className={`relative w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white ${
        exportMode ? "h-full min-h-0 overflow-hidden" : "min-h-screen"
      }`}
    >
      <BackgroundDecor />
      <div
        className={`relative z-10 mx-auto flex max-w-7xl flex-col ${
          exportMode
            ? "h-full min-h-0 px-10 pb-10 pt-10"
            : "min-h-screen px-6 pb-24 pt-24 md:px-10 md:pb-28 md:pt-28"
        }`}
      >
        <div className="mb-6 flex items-start justify-between gap-4 md:mb-8">
          <div className="space-y-3">
            {kicker ? (
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm tracking-[0.22em] text-slate-300 uppercase">
                {kicker}
              </div>
            ) : null}
            <div className="max-w-5xl text-4xl font-bold leading-tight whitespace-pre-line md:text-6xl">
              {title}
            </div>
            {subtitle ? (
              <div className="max-w-4xl text-lg leading-8 text-slate-300 md:text-[1.35rem] md:leading-9">
                {subtitle}
              </div>
            ) : null}
          </div>
          <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right md:block">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Слайд</div>
            <div className="text-2xl font-semibold">{index + 1}<span className="text-slate-500">/{total}</span></div>
          </div>
        </div>
        <div className="flex-1 pt-2 md:pt-3">
          {children}
        </div>
      </div>
    </div>
  );
}

function HeroSlide({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  return (
    <SlideShell kicker={slide.kicker} title={slide.title} subtitle={slide.subtitle} index={index} total={total} exportMode={exportMode}>
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-white/10 bg-white/5 text-white shadow-2xl shadow-black/20 backdrop-blur">
          <CardContent className="flex h-full flex-col justify-between p-7 md:p-8">
            <div>
              <div className="mb-5 flex items-center gap-4">
                <div className="px-1 py-1">
                  <Image
                    src={interactiveLogo}
                    alt="Interactive logo"
                    className="h-7 w-auto object-contain md:h-9"
                    priority
                  />
                </div>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-base text-emerald-300">
                <Lightbulb className="h-4 w-4" /> Бодит туршлага дээр суурилсан санаачилга
              </div>
              <p className="max-w-2xl text-xl leading-9 text-slate-200 md:text-2xl md:leading-10">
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
                  <div className="text-base text-slate-400">{a}</div>
                  <div className="mt-1 text-xl font-semibold leading-8">{b}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <div className="grid content-start gap-4">
          <Card className="border-white/10 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 text-white">
            <CardContent className="p-5">
              <div className="mb-2 flex items-center gap-2 text-base text-cyan-300"><Users className="h-4 w-4" /> Гол мессеж</div>
              <div className="text-[1.7rem] font-semibold leading-snug md:text-[1.9rem]">Иргэн өөрөө бүтээгч болж чадна</div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-gradient-to-br from-violet-400/10 to-fuchsia-500/10 text-white">
            <CardContent className="p-5">
              <div className="mb-2 flex items-center gap-2 text-base text-violet-300"><Layers className="h-4 w-4" /> Хандлага</div>
              <div className="text-[1.7rem] font-semibold leading-snug md:text-[1.9rem]">Цахим аймаг = нэг систем биш, нэгдсэн орчин</div>
            </CardContent>
          </Card>
          <Card className="border-white/10 bg-gradient-to-br from-amber-400/10 to-orange-500/10 text-white">
            <CardContent className="p-5">
              <div className="mb-2 flex items-center gap-2 text-base text-amber-300"><Rocket className="h-4 w-4" /> Зорилго</div>
              <div className="text-[1.7rem] font-semibold leading-snug md:text-[1.9rem]">Дорноговьд хэрэгжүүлж болох бодит эхлэл санал болгох</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SlideShell>
  );
}

function IconGrid({ items }: { items: NonNullable<Slide["iconGrid"]> }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      {items.map(({ icon: Icon, label }) => (
        <Card key={label} className="border-white/10 bg-white/5 text-white">
          <CardContent className="flex flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="rounded-2xl bg-white/10 p-4"><Icon className="h-8 w-8" /></div>
            <div className="text-lg font-medium">{label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-lg leading-8 text-slate-100 md:text-[1.35rem] md:leading-9">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function Timeline({ items, large = false }: { items: NonNullable<Slide["timeline"]>; large?: boolean }) {
  return (
    <div className="relative space-y-4 pl-6">
      <div className="absolute left-[11px] top-0 bottom-0 w-px bg-white/10" />
      {items.map((item, idx) => (
        <div key={idx} className="relative rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="absolute -left-6 top-5 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_0_6px_rgba(255,255,255,0.04)]" />
          <div className={`mb-2 font-semibold uppercase tracking-wide text-cyan-300 ${large ? "text-lg md:text-xl" : "text-base"}`}>{item.time}</div>
          <div className={large ? "text-xl leading-9 text-slate-100 md:text-[1.55rem] md:leading-10" : "text-lg leading-8 text-slate-100 md:text-[1.3rem] md:leading-9"}>{item.text}</div>
        </div>
      ))}
    </div>
  );
}

function Callout({ children, large = false }: { children: React.ReactNode; large?: boolean }) {
  return (
    <div className={large ? "rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-6 text-2xl leading-10 text-cyan-50 md:text-[1.7rem]" : "rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-6 text-xl leading-9 text-cyan-50 md:text-[1.45rem]"}>
      {children}
    </div>
  );
}

function ScreenshotShowcase({
  items,
  layout = "single",
  compact = false,
}: {
  items: ScreenshotItem[];
  layout?: Slide["screenshotLayout"];
  compact?: boolean;
}) {
  const gridClassName =
    layout === "single"
      ? "grid-cols-1"
      : layout === "duo"
        ? "grid-cols-1 xl:grid-cols-2"
        : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3";

  return (
    <div className={`grid gap-4 ${compact ? "xl:grid-cols-3" : gridClassName}`}>
      {items.map((item) => (
        <Card
          key={item.title}
          className="overflow-hidden border-white/10 bg-slate-950/50 text-white shadow-2xl shadow-black/15"
        >
          <div className="border-b border-white/10 bg-slate-900/90 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-300/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 text-sm text-slate-400">e-aimag.veritech.mn</span>
            </div>
          </div>
          <div className={`relative bg-slate-950 ${compact ? "mx-auto h-52 w-full max-w-[250px] md:h-60" : "h-44 md:h-48 xl:h-44"}`}>
            <Image
              src={item.src}
              alt={item.title}
              fill
              className={compact ? "object-contain object-top" : item.fit === "contain" ? "object-contain" : "object-cover"}
              style={!compact && (item.objectPosition || item.fit === "contain") ? { objectPosition: item.objectPosition ?? "center" } : undefined}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
              <div className="mb-2 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-200">
                Бодит жишээ
              </div>
              <div className="text-xl font-semibold leading-snug md:text-2xl">{item.title}</div>
            </div>
          </div>
          <CardContent className="p-4">
            <p className="text-base leading-7 text-slate-300 md:text-lg">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ExperienceColumns({ slide }: { slide: Slide }) {
  const stats = slide.stats;

  if (!slide.twoPanels || slide.twoPanels.length < 2 || !stats?.length) {
    return null;
  }

  return (
    <div className="grid gap-5 xl:grid-cols-3">
      {slide.twoPanels.map((panel) => (
        <Card key={panel.heading} className="border-white/10 bg-white/5 text-white">
          <CardContent className="p-6">
            <div className="mb-4 text-2xl font-semibold">{panel.heading}</div>
            <BulletList items={panel.items} />
          </CardContent>
        </Card>
      ))}

      <Card className="border-white/10 bg-white/5 text-white">
        <CardContent className="p-6">
          <div className="mb-4 text-2xl font-semibold">Тоон үр дүн</div>
          <div className="space-y-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 text-center"
              >
                <div className="text-4xl font-bold md:text-5xl">{stat.value}</div>
                <div className="mt-3 text-lg leading-8 text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function KhovdColumns({ slide }: { slide: Slide }) {
  const portalShot = slide.screenshots?.[0];

  if (!slide.timeline || !portalShot) {
    return null;
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
      <Timeline items={slide.timeline} />

      <Card className="overflow-hidden border-white/10 bg-white/5 text-white">
        <CardContent className="p-5">
          <div className="mb-4 text-2xl font-semibold">{portalShot.title}</div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
            <Image
              src={portalShot.src}
              alt={portalShot.title}
              className="h-auto w-full object-contain"
              priority
            />
          </div>
          <p className="mt-4 text-lg leading-8 text-slate-300">{portalShot.description}</p>
        </CardContent>
      </Card>
    </div>
  );
}

function GenericSlide({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  const emphasizeRoadmap = slide.id === "roadmap";

  return (
    <SlideShell title={slide.title} subtitle={slide.subtitle} index={index} total={total} exportMode={exportMode}>
      <div className="space-y-4 pb-4">
        {slide.id === "experience" ? <ExperienceColumns slide={slide} /> : null}

        {slide.screenshots && slide.id !== "experience" && slide.id !== "khovd" ? (
          <ScreenshotShowcase
            items={slide.screenshots}
            layout={slide.screenshotLayout}
            compact={slide.compactScreenshots}
          />
        ) : null}

        {slide.id === "khovd" ? <KhovdColumns slide={slide} /> : null}
        {slide.iconGrid ? <IconGrid items={slide.iconGrid} /> : null}

        {slide.bullets ? (
          <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
            <BulletList items={slide.bullets} />
            {slide.timeline ? <Timeline items={slide.timeline} large={emphasizeRoadmap} /> : <Callout large={emphasizeRoadmap}>{slide.callout}</Callout>}
          </div>
        ) : null}

        {slide.left && slide.right ? (
          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="border-white/10 bg-white/5 text-white">
              <CardContent className="p-6">
                <div className="mb-4 text-2xl font-semibold">{slide.leftTitle}</div>
                <BulletList items={slide.left} />
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-white/5 text-white">
              <CardContent className="p-6">
                <div className="mb-4 text-2xl font-semibold">{slide.rightTitle}</div>
                <BulletList items={slide.right} />
              </CardContent>
            </Card>
          </div>
        ) : null}

        {slide.cards ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {slide.cards.map((card) => {
              const Icon = card.icon || HeartHandshake;
              return (
                <Card key={card.title} className="border-white/10 bg-white/5 text-white">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex rounded-2xl bg-white/10 p-3"><Icon className="h-6 w-6" /></div>
                    <div className="mb-2 text-2xl font-semibold">{card.title}</div>
                    <div className="text-lg leading-8 text-slate-300 md:text-[1.2rem]">{card.text}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : null}

        {slide.threeCols ? (
          <div className="grid gap-4 lg:grid-cols-3">
            {slide.threeCols.map((col) => (
              <Card key={col.heading} className="border-white/10 bg-white/5 text-white">
                <CardContent className="p-6">
                  <div className="mb-4 text-2xl font-semibold leading-snug">{col.heading}</div>
                  <BulletList items={col.items} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {slide.twoPanels && slide.id !== "experience" ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {slide.twoPanels.map((panel) => (
              <Card key={panel.heading} className="border-white/10 bg-white/5 text-white">
                <CardContent className="p-6">
                  <div className="mb-4 text-2xl font-semibold">{panel.heading}</div>
                  <BulletList items={panel.items} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {slide.timeline && !slide.bullets && slide.id !== "khovd" ? <Timeline items={slide.timeline} large={emphasizeRoadmap} /> : null}

        {slide.stats && slide.id !== "experience" ? (
          <div className="grid gap-5 md:grid-cols-3">
            {slide.stats.map((stat) => (
              <Card key={stat.label} className="border-white/10 bg-gradient-to-br from-white/10 to-white/5 text-white">
                <CardContent className="p-8 text-center">
                  <div className="text-5xl font-bold md:text-6xl">{stat.value}</div>
                  <div className="mt-3 text-lg text-slate-300 md:text-[1.2rem]">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        {slide.tags ? (
          <div className="flex flex-wrap gap-3">
            {slide.tags.map((tag) => (
              <div key={tag} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-base text-slate-100 md:text-lg">
                {tag}
              </div>
            ))}
          </div>
        ) : null}

        {slide.callout ? <Callout large={emphasizeRoadmap}>{slide.callout}</Callout> : null}
        {slide.footer ? <div className="text-lg leading-8 text-slate-400">{slide.footer}</div> : null}
      </div>
    </SlideShell>
  );
}

function FinalSlide({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  return (
    <SlideShell title={slide.title} subtitle={slide.subtitle} index={index} total={total} exportMode={exportMode}>
      <div className="grid h-full gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-white/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-violet-500/10 text-white">
          <CardContent className="flex h-full flex-col justify-center p-10 md:p-14">
            <div className="mb-4 text-base uppercase tracking-[0.25em] text-cyan-300">Гол мессеж</div>
            <div className="text-4xl font-bold leading-tight md:text-6xl">
              Иргэн өөрөө бүтээгч болж чадна
            </div>
            <div className="mt-6 text-2xl leading-10 text-slate-200 md:text-[1.9rem]">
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
              <CardContent className="p-6 text-xl leading-9 md:text-[1.35rem]">{item}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

function RegisterSlide({ slide, index, total, exportMode = false }: { slide: Slide; index: number; total: number; exportMode?: boolean }) {
  return (
    <SlideShell title={slide.title} subtitle={slide.subtitle} index={index} total={total} exportMode={exportMode}>
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="border-white/10 bg-white/5 text-white">
          <CardContent className="p-8 md:p-10">
            <div className="mb-5 flex items-center gap-4">
              <Image
                src={interactiveLogo}
                alt="Interactive logo"
                className="h-8 w-auto object-contain md:h-10"
                priority
              />
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <div className="mb-5 inline-flex rounded-full border border-amber-300/25 bg-amber-300/10 px-4 py-2 text-base text-amber-200">
              Бүртгэлийн анхааруулга
            </div>

            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/10 p-5 text-xl leading-9 text-cyan-50">
              {slide.notice}
            </div>

            {slide.steps ? (
              <div className="mt-6 space-y-4">
                {slide.steps.map((step) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-lg leading-8 text-slate-100"
                  >
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            ) : null}

            {slide.link ? (
              <div className="mt-6">
                <div className="mb-2 text-base text-slate-400">Бүртгэлийн холбоос</div>
                <a
                  href={slide.link}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-lg text-cyan-300 underline decoration-cyan-300/40 underline-offset-4"
                >
                  {slide.link}
                </a>
              </div>
            ) : null}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-gradient-to-br from-white/10 to-white/5 text-white">
          <CardContent className="flex h-full flex-col items-center justify-center p-8 md:p-10">
            <div className="mb-4 text-center text-xl font-semibold text-slate-100 md:text-2xl">
              QR код уншуулаад бүртгүүлнэ үү
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white p-5 shadow-2xl shadow-black/20">
              <Image
                src={trainingRegisterQr}
                alt="Training registration QR code"
                className="h-auto w-[260px] md:w-[320px]"
                priority
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </SlideShell>
  );
}

function renderSlide(slide: Slide, index: number, total: number, exportMode = false) {
  if (slide.theme === "hero") {
    return <HeroSlide slide={slide} index={index} total={total} exportMode={exportMode} />;
  }

  if (slide.theme === "register") {
    return <RegisterSlide slide={slide} index={index} total={total} exportMode={exportMode} />;
  }

  if (slide.theme === "final") {
    return <FinalSlide slide={slide} index={index} total={total} exportMode={exportMode} />;
  }

  return <GenericSlide slide={slide} index={index} total={total} exportMode={exportMode} />;
}

export const slideCount = slides.length;

export function SingleSlideCapture({ slideIndex }: { slideIndex: number }) {
  const safeIndex = Math.min(Math.max(slideIndex, 0), slideCount - 1);
  const slide = slides[safeIndex];

  return (
    <div className="capture-stage bg-slate-950">
      {renderSlide(slide, safeIndex, slideCount, false)}
    </div>
  );
}

export function PresentationDeck({ initialExportMode = false }: { initialExportMode?: boolean }) {
  const [current, setCurrent] = useState(0);
  const [hideChrome, setHideChrome] = useState(false);
  const total = slides.length;
  const progress = useMemo(() => ((current + 1) / total) * 100, [current, total]);
  const isExportMode = initialExportMode;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slideParam = params.get("slide");
    const parsedSlide = slideParam ? Number.parseInt(slideParam, 10) : NaN;

    if (!Number.isNaN(parsedSlide)) {
      setCurrent(Math.min(Math.max(parsedSlide - 1, 0), total - 1));
    }

    setHideChrome(params.get("capture") === "1");

    if (isExportMode) {
      return;
    }

    const onKey = (e: KeyboardEvent) => {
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
  }, [isExportMode, total]);

  if (isExportMode) {
    return (
      <div className="export-deck bg-slate-950 print:bg-slate-950">
        {slides.map((item, index) => (
          <section key={item.id} className="export-slide">
            {renderSlide(item, index, total, true)}
          </section>
        ))}
      </div>
    );
  }

  const slide = slides[current];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {!hideChrome ? (
        <div className="fixed left-0 right-0 top-0 z-40 px-4 pt-4 md:px-6">
          <div className="mx-auto max-w-7xl rounded-full border border-white/10 bg-slate-900/80 p-2 backdrop-blur">
            <div className="flex items-center gap-3 px-2">
              <div className="hidden md:block">
                <Image
                  src={interactiveLogo}
                  alt="Interactive logo"
                  className="h-5 w-auto object-contain"
                  priority
                />
              </div>
              <div className="hidden items-center gap-2 text-base text-slate-300 md:flex">
                <Clock3 className="h-4 w-4" />
                <span>Цахим аймгийн иргэн хөгжүүлэгч</span>
              </div>
              <div className="flex-1"><Progress value={progress} className="h-2 bg-white/10" /></div>
              <div className="text-base text-slate-300">{current + 1} / {total}</div>
            </div>
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div key={slide.id} {...fadeUp} className="relative">
          {renderSlide(slide, current, total)}
        </motion.div>
      </AnimatePresence>

      {!hideChrome ? (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 px-3 py-2 backdrop-blur">
          <Button
            variant="ghost"
            className="rounded-full text-white hover:bg-white/10 hover:text-white"
            onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
            disabled={current === 0}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="max-w-[48vw] truncate px-2 text-base text-slate-200 md:max-w-none">{slide.title}</div>
          <Button
            variant="ghost"
            className="rounded-full text-white hover:bg-white/10 hover:text-white"
            onClick={() => setCurrent((c) => Math.min(c + 1, total - 1))}
            disabled={current === total - 1}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default function PresentationPage() {
  return <PresentationDeck />;
}
