"use client";

import { CalendarCheck, ClipboardCheck, Search, UserCheck } from "lucide-react";
import AppShowcase, {
  type AppFeature,
} from "@/src/components/sections/AppShowcase";
import ManageBookingImage from "../../../public/mobilePage/Manager/Manage Booking.png";
import ApproveImage from "../../../public/mobilePage/Manager/Approve Team Member.png";
import SearchVehiclesImage from "../../../public/mobilePage/Manager/Search Vehicles.png";
import VehicleCheckImage from "../../../public/mobilePage/Manager/Vehicle Check.png";
import DamageReportImage from "../../../public/mobilePage/Manager/Damage Report.png";

// Página Mobile: seção "For managers". Mesmo layout da For Contractors
// (AppShowcase.tsx), com fundo branco e o celular à esquerda; aqui ficam só os textos e as telas.
// No desktop: 2 botões à esquerda, 2 à direita e o último na linha toda.
export const TELAS_MANAGERS: AppFeature[] = [
  { title: "Manage Booking", icon: CalendarCheck, image: ManageBookingImage },
  { title: "Approve Team Member", icon: UserCheck, image: ApproveImage },
  { title: "Search Vehicles", icon: Search, image: SearchVehiclesImage },
  { title: "Vehicle Check", icon: ClipboardCheck, image: VehicleCheckImage },
  {
    title: "Damage Report",
    icon: "/icons/report-search.svg",
    image: DamageReportImage,
  },
];

export default function ForManagers() {
  return (
    <AppShowcase
      id="for-managers"
      eyebrow="For managers"
      title="Lead your team and fleet from one place"
      description="Manage bookings, approve team members and authorise vehicle checks from your phone, wherever you are."
      features={TELAS_MANAGERS}
      showSeeMore={false}
      compact
      tone="light"
      phoneFirst
    />
  );
}
