export type Category = {
  id: string
  icon: string
  image: string
  titleKey: string
  descKey: string
}

export type Stat = {
  value: number
  suffix: string
  labelKey: string
  icon: string
}

export type Project = {
  id: string
  titleKey: string
  descKey: string
  image: string
  statusKey: string
}

export type NewsItem = {
  id: string
  date: string
  titleKey: string
  excerptKey: string
  image: string
}

export type Service = {
  id: string
  icon: string
  labelKey: string
}

export const categories: Category[] = [
  {
    id: "education",
    icon: "BookOpen",
    image: "https://picsum.photos/seed/suryapura-education/600/400",
    titleKey: "categories.education",
    descKey: "categories.education.desc",
  },
  {
    id: "farmers",
    icon: "Sprout",
    image: "https://picsum.photos/seed/suryapura-farmers/600/400",
    titleKey: "categories.farmers",
    descKey: "categories.farmers.desc",
  },
  {
    id: "roads",
    icon: "Construction",
    image: "https://picsum.photos/seed/suryapura-roads/600/400",
    titleKey: "categories.roads",
    descKey: "categories.roads.desc",
  },
  {
    id: "panchayat",
    icon: "Building2",
    image: "https://picsum.photos/seed/suryapura-panchayat/600/400",
    titleKey: "categories.panchayat",
    descKey: "categories.panchayat.desc",
  },
  {
    id: "digital",
    icon: "Fingerprint",
    image: "https://picsum.photos/seed/suryapura-digital/600/400",
    titleKey: "categories.digital",
    descKey: "categories.digital.desc",
  },
]

export const stats: Stat[] = [
  { value: 25, suffix: "+", labelKey: "stats.projects", icon: "FolderKanban" },
  { value: 12, suffix: "", labelKey: "stats.roads", icon: "Road" },
  { value: 8, suffix: "", labelKey: "stats.schools", icon: "School" },
  { value: 100, suffix: "%", labelKey: "stats.digital", icon: "MonitorSmartphone" },
]

export const projects: Project[] = [
  {
    id: "road",
    titleKey: "projects.road.title",
    descKey: "projects.road.desc",
    image: "https://picsum.photos/seed/suryapura-road-const/800/500",
    statusKey: "projects.road.status",
  },
  {
    id: "classroom",
    titleKey: "projects.classroom.title",
    descKey: "projects.classroom.desc",
    image: "https://picsum.photos/seed/suryapura-classroom/800/500",
    statusKey: "projects.classroom.status",
  },
  {
    id: "water",
    titleKey: "projects.water.title",
    descKey: "projects.water.desc",
    image: "https://picsum.photos/seed/suryapura-water/800/500",
    statusKey: "projects.water.status",
  },
  {
    id: "solar",
    titleKey: "projects.solar.title",
    descKey: "projects.solar.desc",
    image: "https://picsum.photos/seed/suryapura-solar/800/500",
    statusKey: "projects.solar.status",
  },
]

export const news: NewsItem[] = [
  {
    id: "n1",
    date: "15 Jun 2026",
    titleKey: "news.n1.title",
    excerptKey: "news.n1.excerpt",
    image: "https://picsum.photos/seed/suryapura-news1/400/300",
  },
  {
    id: "n2",
    date: "08 Jun 2026",
    titleKey: "news.n2.title",
    excerptKey: "news.n2.excerpt",
    image: "https://picsum.photos/seed/suryapura-news2/400/300",
  },
  {
    id: "n3",
    date: "28 May 2026",
    titleKey: "news.n3.title",
    excerptKey: "news.n3.excerpt",
    image: "https://picsum.photos/seed/suryapura-news3/400/300",
  },
]

export const services: Service[] = [
  { id: "birth", icon: "FileText", labelKey: "services.birth" },
  { id: "income", icon: "IndianRupee", labelKey: "services.income" },
  { id: "residence", icon: "Home", labelKey: "services.residence" },
  { id: "caste", icon: "Users", labelKey: "services.caste" },
  { id: "schemes", icon: "ScrollText", labelKey: "services.schemes" },
  { id: "ration", icon: "ShoppingBag", labelKey: "services.ration" },
  { id: "complaint", icon: "MessageCircleWarning", labelKey: "services.complaint" },
  { id: "payment", icon: "CreditCard", labelKey: "services.payment" },
]

export const navLinks = [
  { labelKey: "nav.home", href: "#" },
  { labelKey: "nav.about", href: "#about" },
  { labelKey: "nav.works", href: "#categories" },
  { labelKey: "nav.schemes", href: "#services" },
  { labelKey: "nav.news", href: "#news" },
  { labelKey: "nav.gallery", href: "#gallery" },
  { labelKey: "nav.contact", href: "#footer" },
]

export const heroQuote = {
  textKey: "hero.quote",
  attrKey: "hero.quoteAttr",
}
