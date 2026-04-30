import type { SlideEntry } from './types';
import { CoverSlide } from './01-cover';
import { ExecSummarySlide } from './02-exec-summary';
import { MarketSlide } from './03-market';
import { UzmanlarProfileSlide } from './04-uzmanlar-profile';
import { QuestionsSlide } from './05-questions';
import { DivDiagnosis, DivLocal, DivGlobal, DivStrategy, DivInvestment } from './section-divider';
import { LighthouseSlide } from './06-lighthouse';
import { TechnicalSlide } from './07-technical';
import { ContentSlide } from './08-content';
import { BacklinksSlide } from './09-backlinks';
import { LocalComparisonSlide } from './10-local-comparison';
import { LeadersRadarSlide } from './11-leaders-radar';
import { MidTierSlide } from './12-mid-tier';
import { AwpSegmentSlide } from './13-awp-segment';
import { KeywordGapTrSlide } from './14-keyword-gap-tr';
import { SerpAnatomySlide } from './15-serp-anatomy';
import { GlobalComparisonSlide } from './16-global-comparison';
import { MultilangModelsSlide } from './17-multilang-models';
import { AuthoritySlide } from './18-authority';
import { KnuckleSegmentSlide } from './19-knuckle-segment';
import { GlobalKeywordsSlide } from './20-global-keywords';
import { StrategyPillarsSlide } from './21-strategy-pillars';
import { ArchitectureSlide } from './22-architecture';
import { UxComponentsSlide } from './23-ux-components';
import { ContentCalendarSlide } from './24-content-calendar';
import { RoadmapSlide } from './25-roadmap';
import { KpiSlide } from './26-kpi';
import { ToolsSlide } from './27-tools';
import { NextStepsSlide } from './28-next-steps';

export const slides: SlideEntry[] = [
  // Bölüm 1 — Açılış
  { id: 'cover', section: 'Açılış', title: 'Kapak', Component: CoverSlide },
  { id: 'exec', section: 'Yönetici Özeti', title: 'Üretimde lider, dijitalde geride', Component: ExecSummarySlide },
  { id: 'market', section: 'Sektör Panoraması', title: '$43 milyar pazar, %4.7 büyüme', Component: MarketSlide },
  { id: 'profile', section: 'Uzmanlar Profili', title: 'Üretim ve ihracat liderliği', Component: UzmanlarProfileSlide },
  { id: 'questions', section: 'Gündem', title: '4 ana soru', Component: QuestionsSlide },

  // Bölüm 2 — Teşhis
  { id: 'div-diagnosis', section: 'Teşhis', title: 'Bölüm 02 — Mevcut Durum', Component: DivDiagnosis },
  { id: 'lighthouse', section: 'Lighthouse', title: 'Performans 48/100', Component: LighthouseSlide },
  { id: 'technical', section: 'Teknik SEO', title: '12 kontrol noktası', Component: TechnicalSlide },
  { id: 'content', section: 'İçerik', title: 'Pros / Cons denetimi', Component: ContentSlide },
  { id: 'backlinks', section: 'Otorite', title: 'DR 12 vs sektör 24', Component: BacklinksSlide },

  // Bölüm 3 — Yerel
  { id: 'div-local', section: 'Yerel', title: 'Bölüm 03 — Türkiye Rakipleri', Component: DivLocal },
  { id: 'local-comp', section: 'Yerel Karşılaştırma', title: '13 firma DR + trafik', Component: LocalComparisonSlide },
  { id: 'leaders-radar', section: 'Liderler', title: 'Hidrokon, Arnikon, Erkin radar', Component: LeadersRadarSlide },
  { id: 'mid-tier', section: 'Orta Grup', title: 'Erkin, Paksan, MPG, Güralp', Component: MidTierSlide },
  { id: 'awp', section: 'AWP Segmenti', title: 'Sepetli platform liderlik alanı', Component: AwpSegmentSlide },
  { id: 'kw-tr', section: 'Anahtar Kelime', title: 'Türkiye gap haritası', Component: KeywordGapTrSlide },
  { id: 'serp', section: 'SERP', title: 'Araç üstü vinç anatomisi', Component: SerpAnatomySlide },

  // Bölüm 4 — Global
  { id: 'div-global', section: 'Global', title: 'Bölüm 04 — Global Rakipler', Component: DivGlobal },
  { id: 'global-comp', section: 'Global Karşılaştırma', title: '13 firma 3 tier', Component: GlobalComparisonSlide },
  { id: 'multilang', section: 'Çoklu Dil', title: 'Palfinger 18 dil modeli', Component: MultilangModelsSlide },
  { id: 'authority', section: 'Otorite', title: 'Liebherr + Tadano backlink', Component: AuthoritySlide },
  { id: 'knuckle', section: 'Knuckle Boom', title: '9 oyuncu bubble matrisi', Component: KnuckleSegmentSlide },
  { id: 'kw-global', section: 'Global Anahtar Kelime', title: 'İhracat fırsat haritası', Component: GlobalKeywordsSlide },

  // Bölüm 5 — Strateji
  { id: 'div-strategy', section: 'Strateji', title: 'Bölüm 05 — Yol Haritası', Component: DivStrategy },
  { id: 'pillars', section: 'Strateji Çerçevesi', title: '4 sütun paralel sprint', Component: StrategyPillarsSlide },
  { id: 'architecture', section: 'Bilgi Mimarisi', title: '7 dil × 6 hub', Component: ArchitectureSlide },
  { id: 'ux', section: 'UX/UI', title: '9 kritik bileşen', Component: UxComponentsSlide },
  { id: 'calendar', section: 'İçerik Takvimi', title: '12 ay · 247 blog · 24 vaka', Component: ContentCalendarSlide },
  { id: 'roadmap', section: 'Yol Haritası', title: '90/180/365 + projeksiyon', Component: RoadmapSlide },
  { id: 'kpi', section: 'KPI', title: '5 grup · 16 metrik', Component: KpiSlide },

  // Bölüm 6 — Yatırım
  { id: 'div-investment', section: 'Yatırım', title: 'Bölüm 06 — Sonraki Adım', Component: DivInvestment },
  { id: 'tools', section: 'Araç Yığını', title: 'Ücretsiz vs Profesyonel', Component: ToolsSlide },
  { id: 'next', section: 'Sonraki Adım', title: 'İlk 30 gün teslim paketi', Component: NextStepsSlide },
];
