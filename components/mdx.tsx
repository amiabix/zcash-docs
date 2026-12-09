import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import * as LearnDiagrams from '@/components/diagrams/learn';
import * as NullifierDiagrams from '@/components/diagrams/nullifiers';
import * as Visuals from '@/components/diagrams/visuals';
import * as ZcashjsDiagrams from '@/components/diagrams/zcashjs';
import * as ThsDiagrams from '@/components/diagrams/ths';
import * as BuildDiagrams from '@/components/diagrams/build';
import * as ReferenceDiagrams from '@/components/diagrams/reference';
import type { MDXComponents } from 'mdx/types';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Step,
    Steps,
    Tab,
    Tabs,
    Accordion,
    Accordions,
    TypeTable,
    ...LearnDiagrams,
    ...NullifierDiagrams,
    ...Visuals,
    ...ZcashjsDiagrams,
    ...ThsDiagrams,
    ...BuildDiagrams,
    ...ReferenceDiagrams,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
