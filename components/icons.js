import {
  BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, CheckCircle2, Clock3,
  CodeXml, ContactRound, Handshake, LayoutGrid, ListChecks, Megaphone,
  MessagesSquare, PanelsTopLeft, PenTool, Rocket, Server, Store, TrendingUp,
  UserRoundPlus, UsersRound,
} from 'lucide-react';

const icons = {
  BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, CheckCircle2, Clock3,
  CodeXml, ContactRound, Handshake, LayoutGrid, ListChecks, Megaphone,
  MessagesSquare, PanelsTopLeft, PenTool, Rocket, Server, Store, TrendingUp,
  UserRoundPlus, UsersRound,
};

export function Icon({ name, ...props }) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
