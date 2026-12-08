import { Component, computed, inject, signal } from '@angular/core';
import {
  AccordionComponent,
  AccordionItemComponent,
  AlertComponent,
  BadgeComponent,
  ButtonComponent,
  CalendarComponent,
  CardComponent,
  CheckboxComponent,
  DescriptionListComponent,
  DialogComponent,
  MultiSelectComponent,
  StatComponent,
  SwitchComponent,
  TabComponent,
  TableComponent,
  TabsComponent,
  ToasterComponent,
  ToastService,
  TooltipDirective,
  UcamInputComponent,
  UcamOption,
  UcamSelectComponent,
  type UcamDescriptionItem,
} from '../../../ucam-design-system/src/public-api';

interface DocItem {
  id: string;
  name: string;
  category: 'Fundamentos' | 'Atoms' | 'Molecules' | 'Estruturais' | 'Sistemas';
  description: string;
  code: string;
}

@Component({
  selector: 'app-root',
  imports: [
    ButtonComponent,
    BadgeComponent,
    AlertComponent,
    CardComponent,
    StatComponent,
    DescriptionListComponent,
    TableComponent,
    CheckboxComponent,
    SwitchComponent,
    TooltipDirective,
    TabsComponent,
    TabComponent,
    AccordionComponent,
    AccordionItemComponent,
    DialogComponent,
    ToasterComponent,
    UcamInputComponent,
    UcamSelectComponent,
    MultiSelectComponent,
    CalendarComponent,
  ],
  templateUrl: './app.html',
})
export class App {
  readonly darkMode = signal(false);
  readonly selectedId = signal<string>('button');
  readonly copied = signal(false);
  readonly checkboxDemo = signal(true);
  readonly switchDemo = signal(false);
  readonly dialogOpen = signal(false);
  readonly activeTab = signal('visao');
  private readonly toastService = inject(ToastService);

  readonly docs: DocItem[] = [
    {
      id: 'cores-tokens',
      name: 'Cores & Tokens',
      category: 'Fundamentos',
      description: 'Paleta semântica em OKLCH com suporte automático a tema claro e escuro.',
      code: `bg-primary text-primary-foreground\nbg-secondary text-secondary-foreground\nbg-destructive text-destructive-foreground\nbg-card text-card-foreground border-border`,
    },
    {
      id: 'tipografia-raios',
      name: 'Tipografia & Raios',
      category: 'Fundamentos',
      description: 'Hierarquia tipográfica e escala de arredondamento baseada em --radius (0.625rem).',
      code: `rounded-sm | rounded-md | rounded-lg | rounded-xl`,
    },
    {
      id: 'button',
      name: 'Button',
      category: 'Atoms',
      description: 'Botão com variantes tipadas via CVA, tamanhos e estado de carregamento.',
      code: `<ucam-button variant="primary">Primary</ucam-button>\n<ucam-button variant="secondary">Secondary</ucam-button>\n<ucam-button variant="outline">Outline</ucam-button>\n<ucam-button variant="ghost">Ghost</ucam-button>\n<ucam-button variant="danger">Danger</ucam-button>`,
    },
    {
      id: 'badge',
      name: 'Badge',
      category: 'Atoms',
      description: 'Indicador compacto de status ou categoria com tons semânticos.',
      code: `<ucam-badge tone="neutral">Neutral</ucam-badge>\n<ucam-badge tone="info">Info</ucam-badge>\n<ucam-badge tone="success">Success</ucam-badge>\n<ucam-badge tone="warning">Warning</ucam-badge>\n<ucam-badge tone="danger">Danger</ucam-badge>`,
    },
    {
      id: 'alert',
      name: 'Alert',
      category: 'Atoms',
      description: 'Mensagem de feedback contextual com suporte a título e fechamento.',
      code: `<ucam-alert tone="info" title="Informação">\n  Componente padronizado no modelo ZardUI.\n</ucam-alert>`,
    },
    {
      id: 'card',
      name: 'Card',
      category: 'Molecules',
      description: 'Contêiner flexível com elevação, espaçamento e suporte a ação.',
      code: `<ucam-card titulo="Título do Card" apoio="Descrição de apoio">\n  Conteúdo interno do card.\n</ucam-card>`,
    },
    {
      id: 'stat',
      name: 'Stat',
      category: 'Molecules',
      description: 'Exibição de métrica com rótulo, valor e metadado opcional.',
      code: `<ucam-stat label="Alunos ativos" value="12.480" meta="+4,2% este mês" tone="success" />`,
    },
    {
      id: 'description-list',
      name: 'Description List',
      category: 'Molecules',
      description: 'Lista de pares rótulo/valor responsiva em 1, 2 ou 3 colunas.',
      code: `<ucam-description-list [items]="items" [columns]="2" />`,
    },
    {
      id: 'table',
      name: 'Table',
      category: 'Molecules',
      description: 'Tabela acessível com suporte a modo compacto e linhas alternadas.',
      code: `<ucam-table [striped]="true" caption="Disciplinas">\n  <thead><tr><th>Código</th><th>Nome</th></tr></thead>\n  <tbody><tr><td>ADS101</td><td>Algoritmos</td></tr></tbody>\n</ucam-table>`,
    },
    {
      id: 'checkbox',
      name: 'Checkbox',
      category: 'Atoms',
      description: 'Caixa de seleção acessível com binding reativo via model().',
      code: `<ucam-checkbox [(checked)]="aceito" label="Aceito os termos" />`,
    },
    {
      id: 'switch',
      name: 'Switch',
      category: 'Atoms',
      description: 'Interruptor booleano com transição suave e suporte a disabled.',
      code: `<ucam-switch [(checked)]="ativo" label="Notificações" />`,
    },
    {
      id: 'tooltip',
      name: 'Tooltip',
      category: 'Atoms',
      description: 'Dica flutuante posicionada automaticamente via diretiva.',
      code: `<ucam-button ucamTooltip="Salvar alterações">Salvar</ucam-button>`,
    },
    {
      id: 'input',
      name: 'Input',
      category: 'Atoms',
      description: 'Campo de texto com suporte a label, máscara, datalist e Reactive Forms.',
      code: `<ucam-input label="Matrícula" placeholder="Digite sua matrícula" />`,
    },
    {
      id: 'select',
      name: 'Select',
      category: 'Atoms',
      description: 'Seletor com busca, overlay CDK e virtual scroll.',
      code: `<ucam-select label="Curso" [options]="options" [search]="true" />`,
    },
    {
      id: 'multiselect',
      name: 'MultiSelect',
      category: 'Atoms',
      description: 'Seleção múltipla com pesquisa e marcar todos.',
      code: `<ucam-multiselect type="multiselect" [options]="options" />`,
    },
    {
      id: 'calendar',
      name: 'Calendar',
      category: 'Atoms',
      description: 'Seletor de data com navegação por dia, mês e período.',
      code: `<ucam-calendar />`,
    },
    {
      id: 'tabs',
      name: 'Tabs',
      category: 'Molecules',
      description: 'Navegação por abas com estado reativo via model().',
      code: `<ucam-tabs [(activeTab)]="tab">\n  <ucam-tab id="a" label="Aba A" [active]="tab === 'a'">Conteúdo A</ucam-tab>\n</ucam-tabs>`,
    },
    {
      id: 'accordion',
      name: 'Accordion',
      category: 'Molecules',
      description: 'Painéis expansíveis com animação de seta e aria-expanded.',
      code: `<ucam-accordion>\n  <ucam-accordion-item title="Pergunta">Resposta</ucam-accordion-item>\n</ucam-accordion>`,
    },
    {
      id: 'dialog',
      name: 'Dialog',
      category: 'Molecules',
      description: 'Modal acessível com backdrop e fechamento configurável.',
      code: `<ucam-dialog [(open)]="aberto" title="Confirmar" description="Deseja continuar?">\n  <ucam-button (clicked)="aberto = false">Fechar</ucam-button>\n</ucam-dialog>`,
    },
    {
      id: 'toast',
      name: 'Toast',
      category: 'Molecules',
      description: 'Notificações flutuantes disparadas via ToastService.',
      code: `toastService.show({ title: 'Salvo!', description: 'Dados atualizados.', tone: 'success' });`,
    },
    {
      id: 'navbar',
      name: 'Navbar',
      category: 'Estruturais',
      description: 'Barra superior institucional com integração ao perfil do usuário e menu.',
      code: `<ucam-navbar />`,
    },
    {
      id: 'profile',
      name: 'Profile',
      category: 'Estruturais',
      description: 'Menu de perfil do usuário com troca de unidade e saída.',
      code: `<ucam-profile [userprofile]="user" />`,
    },
    {
      id: 'sidemenu',
      name: 'Sidemenu',
      category: 'Estruturais',
      description: 'Menu lateral de navegação configurado via UcamDesignSystemService.',
      code: `<ucam-sidemenu />`,
    },
    {
      id: 'page',
      name: 'Page',
      category: 'Estruturais',
      description: 'Template completo de página combinando Navbar, Sidemenu e conteúdo.',
      code: `<ucam-page>\n  <router-outlet />\n</ucam-page>`,
    },
    {
      id: 'sistema-academico',
      name: 'Portal Acadêmico',
      category: 'Sistemas',
      description: 'Exemplo de dashboard acadêmico UCAM combinando Stat, Alert, Table e Badge.',
      code: `<div class="grid gap-4 md:grid-cols-3">\n  <ucam-stat label="CR Geral" value="8,7" tone="success" />\n  <ucam-stat label="Disciplinas" value="6" meta="Semestre 2026.2" />\n  <ucam-stat label="Frequência" value="94%" tone="success" />\n</div>`,
    },
    {
      id: 'sistema-vestibular',
      name: 'Vestibular Online',
      category: 'Sistemas',
      description: 'Fluxo de inscrição inspirado no app vestibular-online do ucamds.',
      code: `<ucam-card titulo="Inscrição Vestibular 2026" apoio="Confira seus dados antes de confirmar">\n  <ucam-description-list [items]="candidatoItems" [columns]="2" />\n  <ucam-checkbox [(checked)]="aceito" label="Confirmo a veracidade dos dados" />\n</ucam-card>`,
    },
  ];

  readonly descriptionItems: UcamDescriptionItem[] = [
    { label: 'Instituição', value: 'Universidade Candido Mendes' },
    { label: 'Arquitetura', value: 'Standalone + Signals + CVA' },
    { label: 'Estilização', value: 'Tailwind CSS v4 + Tokens CSS', wide: true },
  ];

  readonly selectOptions: UcamOption[] = [
    new UcamOption({ id: 1, label: 'Análise e Desenvolvimento de Sistemas', value: 'ads', valid: true }),
    new UcamOption({ id: 2, label: 'Direito', value: 'dir', valid: true }),
    new UcamOption({ id: 3, label: 'Administração', value: 'adm', valid: true }),
  ];

  readonly activeDoc = computed(
    () => this.docs.find((d) => d.id === this.selectedId()) ?? this.docs[0],
  );

  toggleTheme(): void {
    const next = !this.darkMode();
    this.darkMode.set(next);
    document.documentElement.classList.toggle('dark', next);
  }

  copyText(text: string): void {
    navigator.clipboard?.writeText(text);
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }

  triggerToast(): void {
    this.toastService.show({
      title: 'Operação concluída',
      description: 'Exemplo de notificação no padrão ZardUI.',
      tone: 'success',
    });
  }
}
