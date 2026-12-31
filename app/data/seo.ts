import type { Metadata } from "next";
import { cast, generations } from "./cast";
import { JOB_LINE } from "./site";

const find = (slug: string) => cast.find((m) => m.slug === slug)!;

export function castMeta(slug: string): Metadata {
  const m = find(slug);
  const alias = m.realName ? ` (${m.realName})` : "";
  return {
    title: `${m.name}${alias} — ${m.teamName}`,
    description: `WSE ${m.teamName} ${m.name}${alias} 프로필. 버추얼 캐릭터 소개와 대사, 이야기를 만나보세요.`,
  };
}

export function recruitMeta(slug: string): Metadata {
  const m = find(slug);
  const alias = m.realName ? ` (${m.realName})` : "";
  return {
    title: `${m.name}${alias} 버튜버 모집 — ${m.generation} ${m.teamName}`,
    description: `WSE ${m.generation} ${m.teamName} ${m.name} 역을 맡을 버추얼 스트리머를 모집합니다. ${JOB_LINE}`,
  };
}

export function generationMeta(id: number): Metadata {
  const g = generations.find((x) => x.id === id)!;
  return { title: `${g.label} ${g.teamName} — 버추얼 그룹`, description: `${g.tagline}. ${g.description}`.slice(0, 155) };
}
