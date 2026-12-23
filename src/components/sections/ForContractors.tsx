"use client";

import {
  Calendar,
  CalendarCheck,
  CircleUserRound,
  Clock,
  FileCheck,
  MapPin,
  Truck,
} from "lucide-react";
import AppShowcase, {
  type AppFeature,
} from "@/src/components/sections/AppShowcase";
import AvailabilityImage from "../../../public/mobilePage/Set up work availability.png";
import DailyTasksImage from "../../../public/mobilePage/MyDailyTasks.png";
import InspectionImage from "../../../public/mobilePage/Inspection.png";
import CheckInImage from "../../../public/mobilePage/CheckIn.png";
import SelfieImage from "../../../public/mobilePage/Selfie.png";
import DocCheckImage from "../../../public/mobilePage/DocCheck.png";
import ClockInImage from "../../../public/mobilePage/ClockIn.png";
import ClockOutImage from "../../../public/mobilePage/ClockOut.png";

// Página Mobile: seção "For contractors". O layout e a animação são os da
// seção App da home (AppShowcase.tsx); aqui ficam só os textos e as telas.
// No desktop, os 4 primeiros itens são a coluna da esquerda.
const TELAS: AppFeature[] = [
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
  { title: "Check In", icon: MapPin, image: CheckInImage },
  { title: "Selfie", icon: CircleUserRound, image: SelfieImage },
  { title: "Document Check", icon: FileCheck, image: DocCheckImage },
  { title: "Clock In", icon: Clock, image: ClockInImage },
  { title: "Clock Out", icon: CalendarCheck, image: ClockOutImage },
];

export default function ForContractors() {
  return (
    <AppShowcase
      id="for-contractors"
      eyebrow="For contractors"
      title="Everything for the day, one app"
      description="Tasks, schedules and important updates waiting for your contractors as soon as they open the app."
      features={TELAS}
      showSeeMore={false}
      compact
    />
  );
}
