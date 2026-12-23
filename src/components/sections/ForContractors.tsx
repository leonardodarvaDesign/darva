"use client";

import {
  Bell,
  Calendar,
  CalendarCheck,
  CircleUserRound,
  FileCheck,
  FolderOpen,
  ReceiptText,
  Star,
  Truck,
  UserPlus,
} from "lucide-react";
import AppShowcase, {
  type AppFeature,
} from "@/src/components/sections/AppShowcase";
import AvailabilityImage from "../../../public/mobilePage/Set up work availability.png";
import DailyTasksImage from "../../../public/mobilePage/MyDailyTasks.png";
import InspectionImage from "../../../public/mobilePage/Inspection.png";
import SelfieImage from "../../../public/mobilePage/Selfie.png";
import DocCheckImage from "../../../public/mobilePage/DocCheck.png";
import ScoreImage from "../../../public/mobilePage/score.png";
import ReferralImage from "../../../public/mobilePage/referral.png";
// Mesmas telas da seção App da home.
import InvoiceImage from "../../../public/mobile/png/Invoice.png";
import DocumentsImage from "../../../public/mobile/png/Documents.png";
import NotificationsImage from "../../../public/mobile/png/Notifications.png";

// Página Mobile: seção "For contractors". O layout e a animação são os da
// seção App da home (AppShowcase.tsx); aqui ficam só os textos e as telas.
// No desktop, os 5 primeiros itens são a coluna da esquerda.
export const TELAS_CONTRACTORS: AppFeature[] = [
  {
    title: "Set up work availability",
    icon: Calendar,
    image: AvailabilityImage,
  },
  {
    title: "Daily Task, stay compliant",
    icon: CalendarCheck,
    image: DailyTasksImage,
  },
  { title: "Make Inspections", icon: Truck, image: InspectionImage },
  { title: "Selfie", icon: CircleUserRound, image: SelfieImage },
  { title: "Document Check", icon: FileCheck, image: DocCheckImage },
  { title: "Invoice", icon: ReceiptText, image: InvoiceImage },
  { title: "Documents", icon: FolderOpen, image: DocumentsImage },
  { title: "Notifications", icon: Bell, image: NotificationsImage },
  { title: "Score", icon: Star, image: ScoreImage },
  { title: "Referral", icon: UserPlus, image: ReferralImage },
];

export default function ForContractors() {
  return (
    <AppShowcase
      id="for-contractors"
      eyebrow="For contractors"
      title="Everything for the day, one app"
      description="Tasks, schedules and important updates waiting for your contractors as soon as they open the app."
      features={TELAS_CONTRACTORS}
      showSeeMore={false}
      compact
    />
  );
}
