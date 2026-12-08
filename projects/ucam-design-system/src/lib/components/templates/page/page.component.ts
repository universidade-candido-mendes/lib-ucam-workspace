import { Component, ChangeDetectionStrategy, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { mergeClasses } from '../../../utils/merge-classes';
import { NavbarComponent } from '../../organisms/navbar/navbar.component';
import { SidemenuComponent } from '../../organisms/sidemenu/sidemenu.component';
import { UcamDesignSystemService } from '../../../ucam-design-system.service';

@Component({
    selector: 'ucam-page',
    imports: [
        NavbarComponent,
        SidemenuComponent
    ],
    templateUrl: './page.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './page.component.scss'
})
export class PageComponent {
    private dsService = inject(UcamDesignSystemService);
    readonly class = input<ClassValue>('');
    protected readonly hostClasses = computed(() => mergeClasses('block min-h-screen bg-background text-foreground', this.class()));
    navState = this.dsService.navState;
}
