export type CareerTimelineItem = Readonly<{
  period: string;
  role: string;
  company: string;
  companyUrl?: string | null;
  description: string;
  isActive: boolean;
}>;

export type CareerContent = Readonly<{
  badge: string;
  title: string;
  description: string;
  timeline: CareerTimelineItem[];
}>;
